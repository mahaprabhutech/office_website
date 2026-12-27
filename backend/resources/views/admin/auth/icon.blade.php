{{-- Local stroke icons. The paired React view uses lucide-react. --}}
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    @switch($name)
        @case('back')
            <path d="M20 12H4m7-7-7 7 7 7" />
            @break
        @case('forward')
            <path d="M4 12h16m-7-7 7 7-7 7" />
            @break
        @case('email')
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m3 6 8 5.6a1.8 1.8 0 0 0 2 0L21 6"/>
            @break
        @case('lock')
            <rect x="4" y="10" width="16" height="12" rx="2"/>
            <path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2"/>
            @break
        @case('eye')
            <path d="M2 12q10-16 20 0-10 16-20 0z"/>
            <circle cx="12" cy="12" r="3.2"/>
            @break
        @case('eye-off')
            <path d="m3 3 18 18M9 5a12 12 0 0 1 13 7l-3 4M6 6q-2 1-4 6 6 10 15 6M9 9a4 4 0 0 0 6 6"/>
            @break
        @case('shield')
            <path d="M12 2q5 3 8 3v7c0 5-3 8-8 10-5-2-8-5-8-10V5q3 0 8-3z"/>
            <path d="m9 12 2 2 4-4"/>
            @break
    @endswitch
</svg>
