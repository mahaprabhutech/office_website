<?php

namespace App\Http\Controllers\Admin\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Support\Admin\WebsiteSettings;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    public function index(Request $request)
    {
        if ($request->boolean('schema')) {
            return response()->json(['fields' => config('website_fields'), 'values' => WebsiteSettings::values()]);
        }

        return SiteSetting::orderBy('group')->orderBy('key')->get()->groupBy('group');
    }

    public function update(Request $request)
    {
        $input = $request->validate(['settings' => ['required', 'array']]);
        WebsiteSettings::save($input['settings']);

        return response()->json(['message' => 'Website settings saved.', 'values' => WebsiteSettings::values()]);
    }
}
