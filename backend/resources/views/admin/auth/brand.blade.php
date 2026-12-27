<div class="signin-scene">
    <div class="signin-brand">
        <img width="56" height="56" src="data:image/webp;base64,{{ base64_encode(file_get_contents(resource_path('admin/brand/brand-symbol.webp'))) }}" alt="">
        <div>
            <strong>{{ config('site_admin.brand.name') }}</strong>
            <span>Innovation Private Limited</span>
        </div>
    </div>
    <div class="signin-motto">Technology<br>rooted in <em>seva.</em></div>
    <div class="signin-temple" aria-hidden="true"></div>
</div>
