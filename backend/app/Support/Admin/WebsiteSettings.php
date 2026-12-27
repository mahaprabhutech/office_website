<?php

namespace App\Support\Admin;

use App\Models\SiteSetting;
use Illuminate\Support\Facades\DB;

class WebsiteSettings
{
    public static function values(): array
    {
        $values = SiteSetting::where('group', 'public')->pluck('value', 'key')->all();
        $legacy = ['email' => 'company_email', 'phone' => 'company_phone', 'address' => 'company_location', 'meta_title' => 'seo_title', 'meta_description' => 'seo_description'];
        foreach (SiteSetting::whereIn('key', array_keys($legacy))->get() as $row) {
            $key = $legacy[$row->key];
            if (! array_key_exists($key, $values)) {
                $values[$key] = $row->value;
            }
        }

        return $values;
    }

    public static function save(array $input): void
    {
        $definitions = config('website_fields');
        $rules = [];
        foreach ($definitions as $key => $field) {
            $rules[$key] = ['sometimes', 'nullable', 'string', match ($field['type']) {
                'url' => 'url:http,https','email' => 'email','image' => 'regex:~^(?:website/media/|/art/|/images/|https?://)[^\s]+$~i',
                'visibility' => 'in:show,hide',default => 'max:20000'
            }, $field['type'] === 'textarea' ? 'max:20000' : 'max:500'];
        }
        $values = validator($input, $rules)->validate();
        DB::transaction(function () use ($definitions, $values) {
            foreach ($values as $key => $value) {
                SiteSetting::updateOrCreate(['key' => $key], ['value' => $value, 'type' => $definitions[$key]['type'], 'group' => 'public']);
            }
        });
    }
}
