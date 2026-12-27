@include('admin.partials.brand-styles', ['includeScene' => true])
<style id="mahaprabhu-login-styles">
    @foreach (['normal', 'italic'] as $variant)
        @font-face {
            font-family: 'Newsreader Variable';
            font-style: {{ $variant }};
            font-weight: 200 800;
            font-display: swap;
            src: url("data:font/woff2;base64,{{ base64_encode(file_get_contents(resource_path("admin/brand/newsreader-latin-wght-{$variant}.woff2"))) }}") format('woff2');
        }
    @endforeach
    body { margin: 0; background: #fffdfa; }
    {!! file_get_contents(resource_path('admin/auth/login.css')) !!}
</style>
