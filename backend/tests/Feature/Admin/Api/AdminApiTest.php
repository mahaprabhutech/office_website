<?php

namespace Tests\Feature\Admin\Api;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AdminApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_admin_dashboard_requires_login(): void
    {
        $this->getJson('/api/admin/dashboard')->assertUnauthorized();
    }

    public function test_the_admin_can_reach_each_module_and_publish_a_service(): void
    {
        $admin = User::create([
            'name' => 'Example', 'email' => 'admin@example.test',
            'password' => bin2hex(random_bytes(20)), 'role' => 'super_admin', 'is_active' => true,
        ]);
        Sanctum::actingAs($admin);

        foreach ([
            'dashboard', 'services', 'projects', 'team-members', 'jobs', 'blog-posts',
            'testimonials', 'enquiries', 'quotations', 'job-applications', 'users', 'settings',
        ] as $resource) {
            $this->getJson('/api/admin/'.$resource)->assertOk();
        }

        $this->postJson('/api/admin/services', [
            'title' => 'Example Service', 'summary' => 'Sample description',
            'description' => 'Sample service', 'active' => true,
        ])->assertCreated();

        $this->getJson('/api/public/services/example-service')
            ->assertOk()->assertJsonPath('title', 'Example Service');
    }
}
