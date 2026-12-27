<?php

namespace Tests\Feature\Admin\Web;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

final class AdminLoginRegressionTest extends TestCase
{
    use RefreshDatabase;

    private function account(array $attributes = []): array
    {
        $input = ['email' => 'admin@example.test', 'password' => bin2hex(random_bytes(20))];
        DB::table('users')->insert($attributes + [
            'name' => 'Test Administrator',
            'email' => $input['email'],
            'password' => Hash::make($input['password']),
            'role' => 'admin',
            'status' => 'active',
            'is_active' => true,
        ]);

        return $input;
    }

    public function test_unreadable_password_returns_a_normal_rejection_instead_of_a_server_error(): void
    {
        Log::spy();
        $input = $this->account(['password' => 'invalid-storage-fixture']);
        $this->from('/admin/login')->post('/admin/login', $input)
            ->assertRedirect('/admin/login')->assertSessionHasErrors('email')
            ->assertSessionMissing('admin_user_id')->assertSessionMissing('_old_input.password');
        $this->assertDatabaseHas('users', ['password' => 'invalid-storage-fixture', 'last_login_at' => null]);
        $this->assertDatabaseCount('admin_activity_logs', 0);
        Log::shouldHaveReceived('warning')->with('admin.login.hash_rejected', ['driver' => config('hashing.driver')])->once();
        $this->get('/admin/login')->assertOk()->assertSee('The administrator email or password is incorrect.');
    }

    public function test_unavailable_optional_login_timestamp_does_not_break_valid_login(): void
    {
        if (DB::connection()->getDriverName() !== 'sqlite') {
            $this->markTestSkipped('The failing update fixture uses an SQLite trigger.');
        }
        $input = $this->account();
        DB::statement("CREATE TRIGGER deny_timestamp BEFORE UPDATE OF last_login_at ON users BEGIN SELECT RAISE(ABORT, 'timestamp unavailable'); END");
        $this->post('/admin/login', $input)->assertRedirect(route('admin.dashboard'))->assertSessionHas('admin_user_id');
        $this->get('/admin/dashboard')->assertOk();
        $this->assertDatabaseHas('admin_activity_logs', ['action' => 'login']);
        $this->assertDatabaseHas('users', ['last_login_at' => null]);
    }

    public static function rejectedAccounts(): array
    {
        return [
            'disabled flag' => [['is_active' => false]],
            'inactive status' => [['status' => 'inactive']],
            'viewer' => [['role' => 'viewer']],
            'empty stored password' => [['password' => '']],
            'incorrect password' => [[], true],
        ];
    }

    #[DataProvider('rejectedAccounts')]
    public function test_rejected_account_has_no_admin_session(array $attributes, bool $incorrect = false): void
    {
        $input = $this->account($attributes);
        if ($incorrect) {
            $input['password'] .= 'x';
        }
        $this->post('/admin/login', $input)->assertRedirect('/admin/login')
            ->assertSessionHasErrors(['email' => 'The administrator email or password is incorrect.'])
            ->assertSessionMissing('admin_user_id')->assertSessionMissing('_old_input.password');
        $this->assertDatabaseCount('admin_activity_logs', 0);
        $this->assertDatabaseHas('users', ['last_login_at' => null]);
        $this->get('/admin/dashboard')->assertRedirect('/admin/login');
    }

    public function test_missing_role_prevents_sign_in_and_displays_a_generic_notice(): void
    {
        $input = $this->account();
        Schema::table('users', fn ($table) => $table->dropColumn('role'));
        $this->post('/admin/login', $input)->assertRedirect('/admin/login')
            ->assertSessionHas('error')->assertSessionMissing('admin_user_id')
            ->assertSessionMissing('_old_input.password');
        $this->get('/admin/login')->assertOk()->assertSee('Administrator sign-in is temporarily unavailable.');
    }

    public function test_login_without_optional_timestamp_column(): void
    {
        $input = $this->account();
        Schema::table('users', fn ($table) => $table->dropColumn('last_login_at'));
        $this->post('/admin/login', $input)->assertRedirect('/admin/dashboard')
            ->assertSessionHas('admin_user_role', 'admin');
        $this->get('/admin/dashboard')->assertOk();
    }

    public function test_database_sessions_and_cache_support_sign_in_dashboard_and_logout(): void
    {
        config(['session.driver' => 'database', 'cache.default' => 'database']);
        $input = $this->account(['role' => 'super_admin']);
        $this->get('/admin/login')->assertOk();
        $this->post('/admin/login', $input)->assertRedirect('/admin/dashboard')
            ->assertSessionHas('admin_user_role', 'super_admin');
        $this->assertNotNull(DB::table('users')->where('email', $input['email'])->value('last_login_at'));
        $this->assertTrue(DB::table('sessions')->exists());
        $this->assertTrue(DB::table('cache')->exists());
        $this->get('/admin/dashboard')->assertOk();
        $this->post('/admin/logout')->assertRedirect('/admin/login')->assertSessionMissing('admin_user_id');
        $this->get('/admin/dashboard')->assertRedirect('/admin/login');
    }
}
