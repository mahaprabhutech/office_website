<?php

namespace Tests\Feature\Admin\Web;

use App\Models\User;
use Database\Seeders\WebsiteContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BladePanelTest extends TestCase
{
    use RefreshDatabase;

    public function test_panel_login_and_redirect_are_separate_from_the_api(): void
    {
        $this->get('/admin/login')->assertOk()->assertViewIs('admin.auth.login');
        $this->get('/admin/dashboard')->assertRedirect(route('admin.login'));
    }

    public function test_admin_can_open_dashboard_module_lists_and_forms(): void
    {
        $this->seed(WebsiteContentSeeder::class);
        $credentials = ['email' => 'panel@example.test', 'password' => bin2hex(random_bytes(20))];
        User::create($credentials + ['name' => 'Example', 'role' => 'super_admin', 'is_active' => true]);

        $this->post('/admin/login', $credentials)->assertRedirect(route('admin.dashboard'));
        $this->get('/admin/dashboard')->assertOk()->assertSee(config('app.frontend_url'));
        foreach (['profile', 'users', 'settings'] as $page) {
            $this->get('/admin/'.$page)->assertOk();
        }

        $this->assertCount(9, config('site_admin.modules'));
        foreach (config('site_admin.modules') as $key => $definition) {
            $this->get('/admin/manage/'.$key)->assertOk()->assertViewIs('admin.content.index');
            if ($definition['create'] ?? true) {
                $this->get('/admin/manage/'.$key.'/create')->assertOk()->assertViewIs('admin.content.form');
            }
        }
        $this->get('/admin/manage/projects/1')->assertOk()->assertViewIs('admin.content.show');
        $this->get('/admin/manage/projects/1/edit')->assertOk()->assertViewIs('admin.content.form');
        $this->post('/admin/logout')->assertRedirect(route('admin.login'));
    }
}
