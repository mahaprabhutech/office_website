<?php

namespace Tests\Feature\Admin\Api;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ReachMapTest extends TestCase
{
    use RefreshDatabase;

    private const PIN = ['country' => 'IND', 'region' => 'Odisha', 'users' => 30, 'lat' => 20.27, 'lng' => 86.55, 'visible' => true];

    private const MAP = ['revision' => 0, 'enabled' => true, 'as_of' => '2026-08-23', 'locations' => [self::PIN]];

    private function actor(string $role = 'admin'): User
    {
        return User::create(['name' => 'Website admin', 'email' => $role.'@example.test', 'role' => $role, 'is_active' => true, 'password' => bin2hex(random_bytes(20))]);
    }

    public function test_map_access_is_limited_to_settings_managers(): void
    {
        $this->getJson('/api/public/home')->assertOk()->assertJsonCount(0, 'reach.locations');
        $this->getJson('/api/admin/reach')->assertUnauthorized();
        Sanctum::actingAs($this->actor('viewer'));
        $this->getJson('/api/admin/reach')->assertForbidden();
        $this->putJson('/api/admin/reach', self::MAP)->assertForbidden();
    }

    public function test_only_published_locations_are_available_and_stale_updates_fail(): void
    {
        Sanctum::actingAs($this->actor());
        $this->getJson('/api/admin/reach')->assertOk()->assertJsonPath('map.revision', 0)->assertJsonPath('countries.IND.name', 'India');
        $input = self::MAP;
        $input['locations'][] = array_replace(self::PIN, ['region' => 'Draft marker', 'visible' => false, 'users' => null]);
        $this->putJson('/api/admin/reach', $input)->assertOk()->assertJsonCount(2, 'map.locations')->assertJsonPath('map.revision', 1);
        $this->getJson('/api/public/home')->assertJsonCount(1, 'reach.locations')->assertJsonPath('reach.as_of', '2026-08-23')
            ->assertJsonPath('reach.locations.0.country_name', 'India')->assertJsonPath('reach.locations.0.users', 30)->assertDontSee('Draft marker')->assertJsonMissingPath('settings.reach_map_v1');
        $this->getJson('/api/public/settings')->assertJsonMissingPath('reach_map_v1')->assertDontSee('Draft marker');
        $this->putJson('/api/admin/reach', $input)->assertUnprocessable()->assertJsonValidationErrors('revision');
        $input['revision'] = 1;
        $input['enabled'] = false;
        $this->putJson('/api/admin/reach', $input)->assertOk();
        $this->getJson('/api/public/home')->assertJsonPath('reach.enabled', false)->assertJsonCount(0, 'reach.locations')->assertJsonMissingPath('reach.as_of');
        $this->putJson('/api/admin/reach', ['revision' => 2, 'enabled' => true, 'locations' => []])->assertOk()->assertJsonCount(0, 'map.locations');
    }

    public function test_rejects_invalid_pins_and_overlapping_totals(): void
    {
        Sanctum::actingAs($this->actor());
        foreach ([['users' => 0], ['users' => 1.55], ['lat' => 92], ['lng' => -181], ['country' => 'XXX'], ['name' => 'Individual person']] as $patch) {
            $input = self::MAP;
            $input['locations'][0] = array_replace(self::PIN, $patch);
            $this->putJson('/api/admin/reach', $input)->assertUnprocessable();
        }
        foreach ([' odisha ', '', null] as $region) {
            $input = self::MAP;
            $input['locations'][] = array_replace(self::PIN, ['region' => $region]);
            $this->putJson('/api/admin/reach', $input)->assertUnprocessable()->assertJsonValidationErrors('locations');
        }
        $this->getJson('/api/admin/reach')->assertJsonPath('map.revision', 0);
    }

    public function test_homepage_copy_and_visibility_can_be_published_independently(): void
    {
        Sanctum::actingAs($this->actor());
        $this->putJson('/api/admin/settings', ['settings' => ['mission_copy' => 'Test mission', 'life_visibility' => 'hide']])->assertOk();
        $this->getJson('/api/public/home')->assertJsonPath('settings.mission_copy', 'Test mission')->assertJsonPath('settings.life_visibility', 'hide');
        $this->putJson('/api/admin/settings', ['settings' => ['life_visibility' => 'unknown']])->assertUnprocessable();
    }

    public function test_blade_and_api_share_the_map(): void
    {
        $credentials = ['email' => 'blade@example.test', 'password' => bin2hex(random_bytes(20))];
        User::create($credentials + ['name' => 'Blade admin', 'is_active' => true, 'role' => 'super_admin']);
        $this->post('/admin/login', $credentials)->assertRedirect(route('admin.dashboard'));
        $this->get('/admin/reach')->assertOk()->assertSee('Save map');
        $this->put('/admin/reach', ['payload' => json_encode(self::MAP)])->assertSessionHasNoErrors()->assertSessionHas('success');
        $this->getJson('/api/public/home')->assertJsonPath('reach.locations.0.region','Odisha');
    }
}
