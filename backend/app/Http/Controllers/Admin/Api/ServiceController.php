<?php

namespace App\Http\Controllers\Admin\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Support\Admin\RecordList;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ServiceController extends Controller
{
    public function index()
    {
        return RecordList::page(Service::orderBy('sort_order'), ['title', 'slug', 'summary'], 'active', 20);
    }

    public function store(Request $request)
    {
        if (! $request->filled('slug') && $request->filled('title')) {
            $base = Str::slug($request->string('title')) ?: Str::lower(Str::random(10));
            $slug = $base;
            for ($i = 2; Service::where('slug', $slug)->exists(); $i++) {
                $slug = $base.'-'.$i;
            }
            $request->merge(['slug' => $slug]);
        }
        $data = $this->validated($request);
        $data['slug'] = $data['slug'] ?? Str::slug($data['title']);

        return response()->json(Service::create($data), 201);
    }

    public function show(Service $service)
    {
        return $service;
    }

    public function update(Request $request, Service $service)
    {
        $data = $this->validated($request, $service->id);
        $data['slug'] ??= $service->slug;
        $service->update($data);

        return $service->fresh();
    }

    public function destroy(Service $service)
    {
        $service->delete();

        return response()->noContent();
    }

    private function validated(Request $request, ?int $id = null): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'slug' => ['nullable', 'alpha_dash', 'string', 'max:170', 'unique:services,slug,'.($id ?? 'NULL')],
            'summary' => ['required', 'string', 'max:500'],
            'description' => ['required', 'string'],
            'icon' => ['nullable', 'string', 'max:100'],
            'image' => ['nullable', 'string', 'max:500'],
            'benefits' => ['nullable', 'array'],
            'process' => ['nullable', 'array'],
            'featured' => ['boolean'],
            'active' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
            'seo_title' => ['nullable', 'string', 'max:180'],
            'seo_description' => ['nullable', 'string', 'max:300'],
        ]);
    }
}
