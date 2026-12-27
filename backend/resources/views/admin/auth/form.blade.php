<form class="login-form admin-login-card" method="POST" action="{{ route('admin.login.submit', [], false) }}">
    @csrf
    <div class="signin-kicker">Website administration</div>
    <h1 id="signin-title">Welcome back</h1>
    <p class="signin-subtitle">Sign in to manage the Mahaprabhu Tech website.</p>

    @if(session('success'))
        <div class="signin-notice positive" role="status">{{ session('success') }}</div>
    @endif
    @if(session('error'))
        <div class="signin-notice" role="alert">{{ session('error') }}</div>
    @endif

    <label for="work-email">Email address</label>
    <div class="signin-field">
        @include('admin.auth.icon', ['name' => 'email'])
        <input type="email" name="email" id="work-email" value="{{ old('email') }}"
            autocomplete="username" inputmode="email" autocapitalize="none" spellcheck="false"
            placeholder="name@company.com" required maxlength="255"
            @error('email') aria-invalid="true" aria-describedby="email-error" @enderror>
    </div>
    @error('email')<p id="email-error" class="signin-error" role="alert">{{ $message }}</p>@enderror

    <label for="work-password">Password</label>
    <div class="signin-field">
        @include('admin.auth.icon', ['name' => 'lock'])
        <input type="password" name="password" id="work-password" autocomplete="current-password"
            placeholder="Enter your password" required maxlength="255"
            @error('password') aria-invalid="true" aria-describedby="password-error" @enderror>
        <button type="button" class="signin-reveal" aria-label="Show password"
            aria-controls="work-password" data-password-toggle hidden>
            @include('admin.auth.icon', ['name' => 'eye'])
            @include('admin.auth.icon', ['name' => 'eye-off'])
        </button>
    </div>
    @error('password')<p id="password-error" class="signin-error" role="alert">{{ $message }}</p>@enderror

    <button type="submit" class="signin-submit">
        <span>Sign in to dashboard</span>
        @include('admin.auth.icon', ['name' => 'forward'])
    </button>
    <p class="signin-note">
        @include('admin.auth.icon', ['name' => 'shield'])
        <span>Access is limited to authorised administrators.</span>
    </p>
</form>
