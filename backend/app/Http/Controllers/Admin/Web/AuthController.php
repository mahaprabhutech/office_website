<?php

namespace App\Http\Controllers\Admin\Web;

use App\Http\Controllers\Controller;
use App\Support\Admin\AdminActivity;
use Illuminate\Database\QueryException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
use Illuminate\View\View;
use RuntimeException;

class AuthController extends Controller
{
    public function showLogin(): View|RedirectResponse
    {
        if (session()->has('admin_user_id')) {
            return redirect()->route('admin.dashboard');
        }

        return view('admin.auth.login');
    }

    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email', 'max:255'],
            'password' => ['required', 'string', 'max:255'],
        ]);

        try {
            $columns = array_flip(Schema::getColumnListing('users'));
            // Both shipped schemas identify an administrator by role and account state.
            if (! isset($columns['id'], $columns['name'], $columns['email'], $columns['password'], $columns['role'])
                || (! isset($columns['status']) && ! isset($columns['is_active']))) {
                Log::error('admin.login.schema_unavailable');

                return $this->unavailable($request);
            }

            $query = DB::table('users')
                ->where('email', strtolower(trim($credentials['email'])))
                ->whereIn('role', ['admin', 'super_admin']);

            if (isset($columns['is_active'])) {
                $query->where('is_active', true);
            }
            if (isset($columns['status'])) {
                $query->where('status', 'active');
            }

            $user = $query->first();
        } catch (QueryException $exception) {
            // Do not log the SQL, bound values, email or submitted password.
            Log::error('admin.login.lookup_failed', ['sqlstate' => $exception->getCode()]);

            return $this->unavailable($request);
        }

        if (! $user || ! $this->validPassword($credentials['password'], $user->password)) {
            return redirect()->route('admin.login')
                ->withInput($request->only('email'))
                ->withErrors(['email' => 'The administrator email or password is incorrect.']);
        }

        $request->session()->regenerate();
        $request->session()->put([
            'admin_user_id' => $user->id,
            'admin_user_name' => $user->name ?? 'Administrator',
            'admin_user_email' => $user->email,
            'admin_user_role' => $user->role,
        ]);

        // Authentication is complete. This optional timestamp is display metadata.
        if (isset($columns['last_login_at'])) {
            $now = now();
            try {
                DB::table('users')->where('id', $user->id)->update([
                    'last_login_at' => $now,
                    ...(isset($columns['updated_at']) ? ['updated_at' => $now] : []),
                ]);
            } catch (QueryException $exception) {
                Log::warning('admin.login.timestamp_skipped', ['sqlstate' => $exception->getCode()]);
            }
        }

        AdminActivity::record('login', 'authentication', (int) $user->id, 'Administrator signed in.');

        return redirect()->intended(route('admin.dashboard'))
            ->with('success', 'Welcome back, '.($user->name ?? 'Administrator').'.');
    }

    private function validPassword(
        #[\SensitiveParameter] string $password,
        #[\SensitiveParameter] ?string $storedHash
    ): bool {
        if ($storedHash === null || $storedHash === '') {
            Log::warning('admin.login.hash_missing');

            return false;
        }

        try {
            return Hash::check($password, $storedHash);
        } catch (RuntimeException $exception) {
            // A malformed or incompatible stored value can make Laravel throw.
            // Reject the attempt. Never switch algorithms or rewrite the password here.
            Log::warning('admin.login.hash_rejected', ['driver' => config('hashing.driver')]);

            return false;
        }
    }

    private function unavailable(Request $request): RedirectResponse
    {
        return redirect()->route('admin.login')
            ->withInput($request->only('email'))
            ->with('error', 'Administrator sign-in is temporarily unavailable. Please contact the site administrator.');
    }

    public function logout(Request $request): RedirectResponse
    {
        AdminActivity::record('logout', 'authentication', (int) session('admin_user_id'), 'Administrator signed out.');

        $request->session()->forget([
            'admin_user_id',
            'admin_user_name',
            'admin_user_email',
            'admin_user_role',
        ]);

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login')
            ->with('success', 'You have been signed out securely.');
    }
}
