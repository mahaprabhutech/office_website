<?php

namespace Tests\Feature\Admin\Web;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LoginPresentationTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_renders_with_no_public_assets_or_dashboard_styles(): void
    {
        $this->app->usePublicPath(storage_path('framework/testing/no-public-assets'));
        $page = $this->get('/admin/login')->assertOk();
        $page->assertViewIs('admin.auth.login')
            ->assertSee('id="mahaprabhu-login-styles"', false)
            ->assertSee('data:image/webp;base64,', false)
            ->assertSee('data:font/woff2;base64,', false)
            ->assertSee('class="signin-temple"', false)
            ->assertSee('data-password-toggle', false)
            ->assertSee('action="/admin/login"', false)
            ->assertSee('name="_token"', false)
            ->assertSee('autocomplete="current-password"', false)
            ->assertDontSee('/admin-assets/', false)
            ->assertDontSee('rel="stylesheet"', false)
            ->assertDontSee('<script src=', false)
            ->assertDontSee('mahaprabhu-panel-styles');
    }

    public function test_redirect_and_validation_messages_are_readable_in_the_sign_in_form(): void
    {
        $this->get('/admin/dashboard')->assertRedirect(route('admin.login'));
        $this->get('/admin/login')->assertSee('Please sign in to continue.');
        $this->from('/admin/login')->post('/admin/login', ['email' => 'not-an-email', 'password' => ''])
            ->assertRedirect('/admin/login')
            ->assertSessionHasErrors(['email', 'password']);
        $this->get('/admin/login')->assertOk()->assertSee('id="email-error"', false)
            ->assertSee('aria-describedby="password-error"', false)
            ->assertSee('value="not-an-email"', false);
    }
}
