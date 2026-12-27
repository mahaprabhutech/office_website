@include('admin.partials.brand-styles', ['includeScene' => request()->routeIs('admin.dashboard')])
{{-- The panel has its own stylesheet list. Sign-in never loads these rules. --}}
<style id="mahaprabhu-panel-styles">
@foreach(['base', 'layout', 'components', 'dashboard', 'tables', 'forms', 'details-and-settings', 'responsive', 'heritage'] as $sheet)
{!! file_get_contents(resource_path("admin/panel/css/{$sheet}.css")) !!}
@endforeach
</style>
