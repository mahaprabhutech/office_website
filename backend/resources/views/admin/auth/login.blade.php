<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="#21100d">
    <title>Administrator Login | {{ config('site_admin.brand.name') }}</title>
    <link rel="icon" href="data:image/webp;base64,{{ base64_encode(file_get_contents(resource_path('admin/brand/brand-symbol.webp'))) }}">
    @include('admin.auth.appearance')
</head>
<body>
    <main class="mti-login" aria-labelledby="signin-title">
        @include('admin.auth.brand')
        <section class="signin-panel" aria-labelledby="signin-title">
            <a class="signin-back" href="{{ config('app.frontend_url') }}">
                @include('admin.auth.icon', ['name' => 'back'])
                Back to website
            </a>
            @include('admin.auth.form')
            <footer class="signin-footer">© {{ date('Y') }} {{ config('site_admin.brand.company') }}</footer>
        </section>
    </main>
    <script>{!! file_get_contents(resource_path('admin/auth/login.js')) !!}</script>
</body>
</html>
