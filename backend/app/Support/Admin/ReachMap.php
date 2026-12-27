<?php

namespace App\Support\Admin;

use App\Models\SiteSetting;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

final class ReachMap
{
    private const KEY = 'reach_map_v1';

    private static function unpack(?SiteSetting $row): array
    {
        return $row ? json_decode($row->value, true, 512, JSON_THROW_ON_ERROR)
            : ['enabled' => true, 'revision' => 0, 'as_of' => null, 'locations' => []];
    }

    public static function read(): array
    {
        return self::unpack(SiteSetting::where('key', self::KEY)->first());
    }

    public static function published(): array
    {
        $data = self::read();
        if (! $data['enabled']) {
            return ['enabled' => false, 'locations' => []];
        }
        $points = [];
        foreach ($data['locations'] as $item) {
            if (! $item['visible']) {
                continue;
            }
            unset($item['visible']);
            $item['country_name'] = config('reach_countries.'.$item['country'].'.name');
            $points[] = $item;
        }

        return ['enabled' => true, 'locations' => $points, 'as_of' => $points ? $data['as_of'] : null];
    }

    public static function save(array $input): array
    {
        $data = validator($input, [
            'revision' => ['required', 'integer', 'min:0'],
            'enabled' => ['required', 'boolean'],
            'as_of' => ['nullable', 'date_format:Y-m-d'],
            'locations' => ['present', 'array', 'max:250'],
            'locations.*' => ['array:country,region,lat,lng,users,visible'],
            'locations.*.country' => ['required', 'string', Rule::in(array_keys(config('reach_countries')))],
            'locations.*.region' => ['nullable', 'string', 'max:70'],
            'locations.*.users' => ['nullable', 'integer', 'between:1,1000000000'],
            'locations.*.visible' => ['required', 'boolean'],
            'locations.*.lat' => ['required', 'numeric', 'between:-60,86'],
            'locations.*.lng' => ['required', 'numeric', 'between:-180,180'],
        ])->validate();

        $points = [];
        $seen = [];
        foreach ($data['locations'] as $row) {
            $code = $row['country'];
            $region = trim($row['region'] ?? '');
            $key = mb_strtolower($region);
            if (isset($seen[$code][$key]) || isset($seen[$code]['']) || ($key === '' && isset($seen[$code]))) {
                throw ValidationException::withMessages(['locations' => 'Use one total per country or distinct regions in that country. Check '.config("reach_countries.$code.name").'.']);
            }
            $seen[$code][$key] = true;
            $points[] = ['country' => $code, 'region' => $region, 'lat' => round((float) $row['lat'], 3), 'lng' => round((float) $row['lng'], 3),
                'users' => isset($row['users']) ? (int) $row['users'] : null, 'visible' => (bool) $row['visible']];
        }

        return DB::transaction(function () use ($data, $points) {
            $row = SiteSetting::firstOrCreate(['key' => self::KEY], ['group' => 'administration', 'type' => 'json', 'value' => json_encode(self::unpack(null))]);
            $row = SiteSetting::whereKey($row->id)->lockForUpdate()->firstOrFail();
            $current = self::unpack($row);
            if ($current['revision'] !== (int) $data['revision']) {
                throw ValidationException::withMessages(['revision' => 'The map has changed in another session. Reload before editing again.']);
            }
            $map = ['enabled' => (bool) $data['enabled'], 'as_of' => $data['as_of'] ?? null, 'locations' => $points, 'revision' => $current['revision'] + 1];
            $row->update(['group' => 'administration', 'type' => 'json', 'value' => json_encode($map, JSON_THROW_ON_ERROR)]);

            return $map;
        });
    }
}
