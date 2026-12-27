<?php

namespace App\Http\Controllers\Admin\Web;

use App\Http\Controllers\Controller;
use App\Support\Admin\AdminActivity;
use App\Support\Admin\WebsiteSettings;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    public function index()
    {
        $settings = config('website_fields');
        $values = WebsiteSettings::values();
        $groups = collect($settings)->groupBy('group', true);

        return view('admin.settings.index', compact('groups', 'settings', 'values') + ['keyColumn' => 'key', 'valueColumn' => 'value']);
    }

    public function update(Request $request)
    {
        $input = $request->except(['_method', '_token']);
        foreach (config('website_fields') as $key => $field) {
            if ($field['type'] !== 'image') {
                continue;
            }
            unset($input[$key]);
            if ($request->hasFile($key)) {
                $request->validate([$key => ['image', 'mimes:jpg,jpeg,png,webp', 'max:5120']]);
                $input[$key] = $request->file($key)->store('website/media/'.now()->format('Y/m'), 'public');
            } elseif ($request->boolean('remove_'.$key)) {
                $input[$key] = null;
            }
        }
        WebsiteSettings::save($input);
        AdminActivity::record('update', 'site-settings', null, 'Updated website settings.');

        return back()->with('success', 'Website settings saved.');
    }
}
