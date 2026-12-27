<?php

// Used by both administration interfaces. Keys are stored in site_settings.
$fields = [];
$section = function ($group, $rows) use (&$fields) {
    foreach ($rows as $key => $definition) {
        [$label,$type] = array_pad((array) $definition, 2, 'text');
        $fields[$key] = compact('label', 'type', 'group');
    }
};
$section('Company', [
    'company_name' => 'Company name', 'company_tagline' => 'Short tagline', 'company_description' => ['Footer description', 'textarea'],
    'company_logo' => ['Website logo on light backgrounds', 'image'], 'company_logo_dark' => ['Website logo on dark backgrounds', 'image'],
]);
$section('Contact', [
    'company_email' => ['General email', 'email'], 'support_email' => ['Support email', 'email'],
    'company_phone' => 'Phone number', 'company_location' => ['Office address', 'textarea'],
]);
$section('Homepage', [
    'hero_label' => 'Opening label', 'hero_title' => 'Hero title', 'hero_subtitle' => ['Hero description', 'textarea'],
    'hero_image' => ['Opening illustration', 'image'], 'projects_count' => 'Project count', 'solutions_count' => 'Service count',
    'projects_heading' => 'Featured projects heading', 'services_heading' => 'Services heading',
    'news_heading' => 'Insights heading', 'footer_heading' => 'Footer invitation',
]);
$section('Emblem', [
    'emblem_title' => 'Heading', 'emblem_intro' => ['Introduction', 'textarea'],
    'red_value' => 'Red ring value', 'red_meaning' => ['Red ring description', 'textarea'],
    'white_value' => 'White circle value', 'white_meaning' => ['White circle description', 'textarea'],
    'black_value' => 'Black centre value', 'black_meaning' => ['Black centre description', 'textarea'],
]);
$section('Project slides', [
    'gaumitra_heading' => 'GauMitra headline', 'gaumitra_body' => ['GauMitra description', 'textarea'],
    'gaumitra_image' => ['GauMitra illustration', 'image'],
    'jeev_heading' => 'Jeev Sathi headline', 'jeev_body' => ['Jeev Sathi description', 'textarea'],
    'jeev_image' => ['Jeev Sathi illustration', 'image'],
]);
foreach (['about' => 'About', 'services' => 'Services', 'projects' => 'Projects', 'team' => 'Team', 'blog' => 'Insights', 'careers' => 'Careers', 'technology-security' => 'Technology', 'contact' => 'Contact', 'request-quote' => 'Quote'] as $slug => $page) {
    $section('Page introductions', [$slug.'_title' => $page.' heading', $slug.'_intro' => [$page.' introduction', 'textarea']]);
}
$section('Company pages', [
    'about_story' => ['About page story', 'textarea'],
    'privacy_text' => ['Privacy policy', 'textarea'], 'terms_text' => ['Terms and conditions', 'textarea'],
]);
$section('Social links', ['linkedin_url' => ['LinkedIn', 'url'], 'facebook_url' => ['Facebook', 'url'], 'instagram_url' => ['Instagram', 'url'], 'youtube_url' => ['YouTube', 'url']]);
$section('Search engines', ['seo_title' => 'Default page title', 'seo_description' => ['Meta description', 'textarea']]);
$section('Menu labels', [
    'nav_home' => 'Home', 'nav_about' => 'About', 'nav_services' => 'Services', 'nav_projects' => 'Projects', 'nav_blog' => 'Insights', 'nav_team' => 'Team', 'nav_careers' => 'Careers', 'nav_technology-security' => 'Technology', 'nav_contact' => 'Contact', 'nav_more' => 'More menu', 'nav_talk' => 'Contact button', 'nav_quote' => 'Quote button',
]);
$section('How we work', ['process_title' => 'Section title', 'process_image' => ['Illustration', 'image']]);
foreach (range(1, 4) as $number) {
    $section('How we work', ["step_{$number}_title" => "Step $number heading", "step_{$number}_description" => ["Step $number description", 'textarea']]);
}
$section('Company pages', ['tech_copy' => ['Technology page body (replaces the standard sections)', 'textarea'], 'about_copy' => ['About page body (replaces the standard sections and story)', 'textarea']]);

$section('Mission & vision', [
    'purpose_visibility' => ['Show on homepage', 'visibility'], 'purpose_heading' => 'Section heading',
    'mission_copy' => ['Our mission', 'textarea'], 'vision_copy' => ['Our vision', 'textarea'], 'purpose_copy' => ['Our purpose on About', 'textarea'],
    'purpose_image' => ['Odisha illustration', 'image'],
]);
$section('How we work', ['work_visibility' => ['Show on homepage', 'visibility']]);
foreach (range(1, 4) as $n) {
    $section('How we work', ["step_{$n}_result" => "Step $n deliverable"]);
}
$section('Life at Mahaprabhu', ['life_visibility' => ['Show on homepage', 'visibility'], 'life_heading' => 'Section heading']);
foreach (range(1, 3) as $n) {
    $section('Life at Mahaprabhu', [
        "life_{$n}_label" => "Story $n label", "life_{$n}_title" => "Story $n heading", "life_{$n}_text" => ["Story $n text", 'textarea'], "life_{$n}_image" => ["Story $n artwork", 'image'],
    ]);
}
$section('World map text', ['reach_heading' => 'Map heading', 'reach_intro' => ['Introduction', 'textarea'], 'reach_cta' => 'Contact button']);
$section('Questions & answers', ['faq_visibility' => ['Show on homepage', 'visibility'], 'faq_heading' => 'Section heading']);
foreach (range(1, 4) as $n) {
    $section('Questions & answers', ["faq_{$n}_q" => "Question $n", "faq_{$n}_a" => ["Answer $n", 'textarea']]);
}

return $fields;
