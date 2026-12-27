import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve, relative, sep } from 'node:path';
import { menu, roleModules } from '../src/admin/config/navigation.js';
import { visibleProjects } from '../src/website/utils/projectVisibility.js';

const root = resolve('src');
const read = (name) => readFileSync(resolve(root, name), 'utf8');

test('public, admin and shared modules respect their import boundaries', () => {
  for (const area of ['website', 'admin', 'shared']) {
    const folder = resolve(root, area);
    for (const file of readdirSync(folder, { recursive: true })) {
      if (!/\.(jsx?|css)$/.test(file)) continue;
      const absolute = resolve(folder, file);
      const code = readFileSync(absolute, 'utf8');
      const imports = /(?:from\s+|import\s*\(?\s*)['"]([^'"]+)['"]/g;
      for (const [, specifier] of code.matchAll(imports)) {
        const target = specifier.startsWith('.')
          ? relative(root, resolve(dirname(absolute), specifier)).split(sep)[0]
          : specifier.match(/^@(website|admin|shared)\//)?.[1];
        if (target) {
          assert.ok([area, 'shared'].includes(target), area + '/' + file + ' imports ' + specifier);
        }
      }
      if (area !== 'admin') {
        assert.doesNotMatch(code, /mahaprabhu_admin_(user|token)/, file);
      }
    }
  }
});

test('admin menu paths and content form modules have corresponding routes', () => {
  const routes = read('admin/AdminRoutes.jsx');
  const paths = menu.map(([path]) => path);
  assert.equal(new Set(paths).size, paths.length);
  for (const [path, , group] of menu) {
    assert.ok(routes.includes('path="' + path + '"'), path);
    assert.ok(roleModules.super_admin.includes(group), group);
  }
  const registry = read('admin/modules/index.js');
  for (const [, resource] of routes.matchAll(/AdminContentPage\s+type="([^"]+)"/g)) {
    assert.ok(registry.includes('./' + resource), resource);
    assert.match(read('admin/modules/' + resource + '.js'), /fields:/);
  }
});

test('public project filtering retains the existing visibility rules', () => {
  const projects = [
    { slug: 'gaumitra' },
    { slug: 'jeev-sathi' },
    { title: 'Fula Wala' },
    { slug: 'private', active: false },
    { slug: 'draft', active: 0 },
  ];
  assert.deepEqual(visibleProjects(projects), projects.slice(0, 2));
});
