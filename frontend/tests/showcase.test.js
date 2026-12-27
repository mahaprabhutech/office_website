import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stories, customIntro } from '../src/website/pages/home/stories.js';

test('The first slide honours custom settings and falls back for starter or blank text', () => {
  assert.deepEqual(
    customIntro({ hero_title: 'Technology that creates meaningful progress.', hero_subtitle: '  ' }),
    { title: '', subtitle: '' },
  );
  assert.deepEqual(customIntro({ hero_title: '  New headline ', hero_subtitle: 'Our own text' }), {
    title: 'New headline',
    subtitle: 'Our own text',
  });
  assert.deepEqual(customIntro({ hero_title: null }), { title: '', subtitle: '' });
});

test('Every homepage illustration has a large and small WebP and complete calls to action', () => {
  assert.equal(new Set(stories.map((s) => s.art)).size, stories.length);
  for (const name of [...stories.map((s) => s.art), 'studio']) {
    for (const variant of ['', '-small']) {
      const file = readFileSync('public/art/' + name + variant + '.webp');
      assert.equal(file.subarray(0, 4).toString(), 'RIFF');
      assert.equal(file.subarray(8, 12).toString(), 'WEBP');
      assert.equal(file.readUInt32LE(4) + 8, file.length);
    }
  }
  for (const story of stories) {
    assert.ok(story.action && story.other && story.label && story.body);
    assert.match(story.to, /^\/(projects|services)(\/[-a-z0-9]+)?$/);
    assert.ok(['/projects', '/services', '/#our-emblem'].includes(story.secondary));
  }
});
