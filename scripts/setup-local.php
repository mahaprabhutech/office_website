<?php

// Run after Composer install. Only initialize this checkout's local SQLite database.
declare(strict_types=1);

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\Artisan;

$project = dirname(__DIR__);
chdir($project.'/backend');
require 'vendor/autoload.php';

function runArtisan(string $command, array $options = []): void
{
    $status = Artisan::call($command, $options);
    echo Artisan::output();
    if ($status !== 0) {
        throw new RuntimeException("Artisan command failed: {$command}");
    }
}

if (is_file('bootstrap/cache/config.php')) {
    throw new RuntimeException('Clear cached local configuration with php artisan config:clear before starting.');
}

if (!is_file('.env')) {
    $example = file_get_contents('.env.example');
    $contents = str_replace(
        ["APP_KEY=\n", "ADMIN_PASSWORD=\n"],
        ['APP_KEY=base64:'.base64_encode(random_bytes(32))."\n", 'ADMIN_PASSWORD='.bin2hex(random_bytes(16))."\n"],
        str_replace("\r\n", "\n", $example)
    );
    $handle = fopen('.env', 'x');
    if (!$handle) {
        throw new RuntimeException('Cannot create backend/.env');
    }
    chmod('.env', 0600);
    fwrite($handle, $contents);
    fclose($handle);
}

$app = require 'bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
$disk = config('database.connections.sqlite.database');
$db = database_path('database.sqlite');
if (!$app->environment('local') || config('database.default') !== 'sqlite'
    || !empty(config('database.connections.sqlite.url'))
    || !in_array($disk, ['database/database.sqlite', $db], true) || is_link($db)) {
    throw new RuntimeException('The launcher only supports local SQLite. See docs/SETUP.md for an existing deployment.');
}
if (blank(config('app.key'))) {
    runArtisan('key:generate');
}

if (!is_file($db) && !touch($db)) {
    throw new RuntimeException('Cannot create database/database.sqlite');
}
$freshDatabase = filesize($db) === 0;
runArtisan('migrate', ['--no-interaction' => true]);
if ($freshDatabase) {
    runArtisan('db:seed', ['--no-interaction' => true]);
    runArtisan('db:seed', ['--class' => 'ProductPortfolioSeeder', '--no-interaction' => true]);
    if (blank(env('ADMIN_PASSWORD'))) {
        echo "No initial admin was created. See docs/SETUP.md for the administrator setup steps.\n";
    } else {
        echo "Find your initial ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env.\n";
    }
}
if (!is_link('public/storage') && !file_exists('public/storage')) {
    runArtisan('storage:link');
}
echo "Website       http://localhost:5173/\n";
echo "React admin   http://localhost:5173/admin/login\n";
echo "Blade admin   http://127.0.0.1:8000/admin/login\n";
