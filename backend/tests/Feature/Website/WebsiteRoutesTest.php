<?php

namespace Tests\Feature\Website;

use Database\Seeders\ProductPortfolioSeeder;
use Database\Seeders\WebsiteContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WebsiteRoutesTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_reads_still_resolve_by_slug(): void
    {
        $this->seed([WebsiteContentSeeder::class, ProductPortfolioSeeder::class]);

        foreach (['home', 'services', 'projects', 'team', 'jobs', 'posts', 'settings'] as $resource) {
            $this->getJson('/api/public/'.$resource)->assertOk();
        }

        $this->getJson('/api/public/projects/gaumitra')->assertOk()->assertJsonPath('title', 'GauMitra');
        $this->getJson('/api/public/projects/jeev-sathi')->assertOk()->assertJsonPath('slug', 'jeev-sathi');
        $this->getJson('/api/public/services/custom-software-development')->assertOk();
        $this->getJson('/api/public/posts/building-responsible-digital-solutions')->assertOk();
    }

    public function test_forms_write_to_the_shared_database(): void
    {
        $person = ['name' => 'Example', 'email' => 'test@example.test', 'mobile' => '1234567890'];
        $this->postJson('/api/contact', $person + ['message' => 'Example enquiry'])
            ->assertCreated()->assertJsonStructure(['reference']);
        $this->postJson('/api/quotations', $person + [
            'project_type' => 'Corporate Website', 'description' => 'Example quote',
        ])->assertCreated()->assertJsonStructure(['reference']);
        $this->assertDatabaseHas('enquiries', ['message' => 'Example enquiry']);
        $this->assertDatabaseHas('quotations', ['description' => 'Example quote']);
    }
}
