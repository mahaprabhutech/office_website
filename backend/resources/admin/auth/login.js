// The form works with JavaScript disabled. Enhance the password control when available.
(() => {
    const form = document.querySelector('.mti-login .login-form');
    const reveal = form.querySelector('[data-password-toggle]');
    const password = form.elements.namedItem('password');
    const submit = form.querySelector('.signin-submit');
    const label = submit.querySelector('span');
    const initial = label.textContent;

    function conceal() {
        password.type = 'password';
        reveal.setAttribute('aria-label', 'Show password');
        reveal.classList.remove('is-visible');
    }
    reveal.hidden = false;
    reveal.addEventListener('click', () => {
        if (password.type === 'text') {
            conceal();
            return;
        }
        password.type = 'text';
        reveal.setAttribute('aria-label', 'Hide password');
        reveal.classList.add('is-visible');
    });
    form.addEventListener('submit', () => {
        conceal();
        submit.disabled = true;
        label.textContent = 'Signing in…';
    });
    window.addEventListener('pageshow', () => {
        conceal();
        submit.disabled = false;
        label.textContent = initial;
    });
})();
