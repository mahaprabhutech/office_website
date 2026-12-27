<?php

namespace App\Support\Admin;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

final class RecordList
{
    public static function page(Builder $query, array $fields, string $state = 'active', int $default = 20): LengthAwarePaginator
    {
        $search = trim((string) request()->input('q', request()->input('search', '')));
        if ($search !== '') {
            $query->where(function ($scope) use ($search, $fields) {
                foreach ($fields as $field) {
                    $scope->orWhere($field, 'like', "%{$search}%");
                }
            });
        }
        $value = request()->input('state', request()->input('status'));
        if ($value !== null && $value !== '') {
            $query->where($state, in_array($state, ['active', 'is_active']) ? ($value === '1') : $value);
        }

        return $query->orderByDesc('id')->paginate(max(1, min(60, request()->integer('limit', $default))));
    }
}
