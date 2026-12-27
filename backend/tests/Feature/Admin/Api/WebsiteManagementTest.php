<?php

namespace Tests\Feature\Admin\Api;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class WebsiteManagementTest extends TestCase
{
    use RefreshDatabase;

    private function signIn(string $role = 'super_admin'): User
    {
        $person = User::create(['name' => 'Example', 'email' => $role.'@example.test', 'password' => bin2hex(random_bytes(20)), 'role' => $role, 'is_active' => true]);
        Sanctum::actingAs($person);

        return $person;
    }

    public function test_team_photo_and_visibility_are_shared_with_the_site(): void
    {
        $this->signIn('editor');
        Storage::fake('public');
        $file = UploadedFile::fake()->createWithContent('eye.webp', file_get_contents(public_path('admin-assets/images/brand-symbol.webp')));
        $path = $this->postJson('/api/admin/media', ['kind' => 'image', 'file' => $file])->assertCreated()->json('path');
        Storage::disk('public')->assertExists($path);
        $data = ['name' => 'Test editor', 'designation' => 'Developer', 'skills' => ['Web', 'Mobile'], 'photo' => $path, 'active' => true];
        $id = $this->postJson('/api/admin/team-members', $data)->assertCreated()->json('id');
        $this->getJson('/api/public/team')->assertJsonPath('0.photo', $path)->assertJsonPath('0.skills.1', 'Mobile');
        $this->getJson('/api/admin/team-members?q=developer&state=1&limit=1')->assertJsonPath('total', 1);
        $data['active'] = false;
        $this->putJson('/api/admin/team-members/'.$id, $data)->assertOk();
        $this->getJson('/api/public/team')->assertExactJson([]);
        $this->deleteJson('/api/admin/team-members/'.$id)->assertNoContent();
    }

    public function test_project_gallery_and_featured_state(): void
    {
        $this->signIn();
        $payload = ['title' => 'An example', 'description' => 'A project', 'category' => 'Design', 'project_status' => 'Live', 'summary' => 'Introduction', 'featured' => true, 'active' => true, 'images' => [['image' => 'website/media/a.webp', 'caption' => 'Photo 1'], ['image' => 'website/media/b.webp', 'caption' => 'Photo 2']]];
        $record = $this->postJson('/api/admin/projects', $payload)->assertCreated()->json();
        $this->getJson('/api/public/home')->assertJsonPath('projects.0.slug', 'an-example');
        $payload['images'] = [$record['images'][1]];
        $payload['title'] = 'Renamed';
        $payload['featured'] = false;
        $url = '/api/admin/projects/'.$record['id'];
        $this->putJson($url, $payload)->assertOk()->assertJsonPath('slug', 'an-example');
        $this->getJson('/api/public/home')->assertJsonCount(0, 'projects');
        $this->getJson('/api/public/projects/an-example')->assertJsonPath('images.0.caption', 'Photo 2')->assertJsonCount(1, 'images');
        $payload['active'] = false;
        $this->putJson($url, $payload)->assertOk();
        $this->getJson('/api/public/projects/an-example')->assertNotFound();
        $this->getJson('/api/public/projects')->assertJsonCount(0, 'data');
        $this->deleteJson($url)->assertNoContent();
    }

    public function test_site_settings_update_and_clear_individual_public_fields(): void
    {
        $this->signIn();
        $this->getJson('/api/admin/settings?schema=1')->assertJsonPath('fields.company_phone.group', 'Contact');
        $this->putJson('/api/admin/settings', ['settings' => ['hero_title' => 'Example headline', 'company_phone' => '12345', 'hero_image' => 'website/media/a.webp']])->assertOk();
        $this->getJson('/api/public/home')->assertJsonPath('settings.hero_title', 'Example headline')->assertJsonPath('settings.hero_image', 'website/media/a.webp');
        $this->putJson('/api/admin/settings', ['settings' => ['hero_title' => null]])->assertOk();
        $this->getJson('/api/public/settings')->assertJsonPath('hero_title', null)->assertJsonPath('company_phone', '12345');
        $this->putJson('/api/admin/settings', ['settings' => ['company_email' => 'invalid']])->assertUnprocessable();
    }

    public function test_viewer_and_hr_see_their_permitted_modules(): void
    {
        $this->signIn('viewer');
        $this->getJson('/api/admin/team-members')->assertOk();
        $this->postJson('/api/admin/team-members', ['name' => 'Example'])->assertForbidden();
        $this->getJson('/api/admin/settings')->assertForbidden();
        $this->signIn('hr');
        $this->getJson('/api/admin/dashboard')->assertJsonStructure(['metrics' => ['jobs', 'job_applications']])->assertJsonMissingPath('recent_enquiries')->assertJsonMissingPath('projects');
        $this->getJson('/api/admin/enquiries')->assertForbidden();
    }

    public function test_new_jobs_quotes_and_applications_reach_the_correct_inbox(): void
    {
        Storage::fake('local');
        $this->signIn();
        $data = ['title' => 'Engineer', 'department' => 'Technology', 'location' => 'Puri', 'employment_type' => 'Full Time', 'qualification' => 'Degree', 'description' => 'Design software', 'active' => true];
        $id = $this->postJson('/api/admin/jobs', $data)->assertCreated()->json('id');
        $this->getJson('/api/public/jobs')->assertJsonPath('0.title', 'Engineer');
        $sender = ['name' => 'Example', 'mobile' => '1234567890', 'email' => 'sample@example.test'];
        $this->postJson('/api/jobs/'.$id.'/apply', $sender + ['resume' => UploadedFile::fake()->create('example.pdf', 30, 'application/pdf'), 'qualification' => 'Degree'])->assertCreated();
        $this->postJson('/api/quotations', $sender + ['project_type' => 'Mobile', 'description' => 'Example app'])->assertCreated();
        $dashboard = $this->getJson('/api/admin/dashboard')->assertJsonPath('pending.job-applications', 1)->assertJsonPath('pending.quotations', 1)->json();
        $path = '/api/admin/job-applications/'.$dashboard['recent_applications'][0]['id'];
        $this->get($path.'/resume')->assertDownload();
        $this->putJson($path, ['status' => 'interview', 'internal_notes' => 'Call'])->assertOk();
        $this->putJson('/api/admin/quotations/'.$dashboard['recent_quotations'][0]['id'], ['status' => 'accepted', 'estimated_amount' => 3600])->assertOk();
        $this->getJson('/api/admin/dashboard')->assertJsonPath('pending.job-applications', 0)->assertJsonPath('pending.quotations', 0);
        $this->deleteJson('/api/admin/jobs/'.$id)->assertUnprocessable();
    }

    public function test_only_approved_reviews_and_released_posts_reach_home(): void
    {
        $this->signIn('editor');
        $data = ['title' => 'Release', 'category' => 'News', 'excerpt' => 'Test', 'content' => 'Example content', 'status' => 'published', 'published_at' => now()->addDay()->toISOString()];
        $id = $this->postJson('/api/admin/blog-posts', $data)->assertCreated()->json('id');
        $this->postJson('/api/admin/testimonials', ['name' => 'Example', 'review' => 'Demo', 'active' => false])->assertCreated();
        $this->getJson('/api/public/home')->assertJsonCount(0, 'posts')->assertJsonCount(0, 'testimonials');
        $data['published_at'] = now()->subDay()->toISOString();
        $this->putJson('/api/admin/blog-posts/'.$id, $data)->assertOk();
        $this->getJson('/api/public/posts/release')->assertOk();
        $this->getJson('/api/public/home')->assertJsonPath('posts.0.title','Release');
    }
}
