{{-- Only local release files. No browser request to /admin-assets is needed. --}}
<style>
    @font-face {
        font-family: 'DM Sans Variable';
        font-style: normal;
        font-weight: 100 1000;
        font-display: swap;
        src: url("data:font/woff2;base64,{{ base64_encode(file_get_contents(resource_path('admin/brand/dm-sans-latin-wght-normal.woff2'))) }}") format('woff2');
    }
    @if($includeScene)
        :root { --mt-scene: url("data:image/webp;base64,{{ base64_encode(file_get_contents(resource_path('admin/brand/puri-jagannath-small.webp'))) }}"); }
    @endif
</style>
