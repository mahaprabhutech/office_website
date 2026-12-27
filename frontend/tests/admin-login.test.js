import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const read = (path) => readFileSync(path, 'utf8');

test('sign-in has an independent entry point and scoped styling', () => {
  assert.match(read('src/App.jsx'), /path="\/admin\/login"/);
  assert.doesNotMatch(read('src/admin/AdminRoutes.jsx'), /AdminLoginPage/);
  assert.match(read('src/admin/pages/auth/AdminLoginPage.jsx'), /import '\.\/login\.css'/);
  for (const name of readdirSync('src/admin/styles').filter((n) => n.endsWith('.css'))) {
    assert.doesNotMatch(read('src/admin/styles/' + name), /admin-login|signin-field|login\.css/, name);
  }
});

test('login artwork and appearance files agree in the complete project', () => {
  const blade = '../backend/resources/admin/';
  if (existsSync(blade)) {
    assert.equal(read('src/admin/pages/auth/login.css'), read(blade + 'auth/login.css'));
    for (const file of ['brand-symbol.webp', 'puri-jagannath-small.webp']) {
      assert.deepEqual(readFileSync('public/art/' + file), readFileSync(blade + 'brand/' + file));
    }
  }
});
