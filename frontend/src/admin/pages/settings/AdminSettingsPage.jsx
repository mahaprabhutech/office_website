import { useEffect, useState } from 'react';
import { ArrowUpRight, Save } from 'lucide-react';
import { Alert, Upload } from '../../components/Common';
import { message } from '../../components/tools';
import api from '../../services/api';
import { Link, useSearchParams } from 'react-router-dom';
import { companyCopy } from '@shared/companyCopy';
const homeTabs = [
  'Homepage',
  'Mission & vision',
  'Project slides',
  'How we work',
  'Life at Mahaprabhu',
  'Emblem',
  'World map text',
  'Questions & answers',
];
const hints = {
  'Mission & vision': 'The mission and vision also appear on the standard About page.',
  'World map text': 'Change the map introduction here. Manage locations and counts separately.',
  'Life at Mahaprabhu':
    'Each story has a tab label, heading, paragraph and illustration. Use landscape images.',
  'How we work': 'Each step includes a short description and what the client receives.',
  'Questions & answers': 'The four answers open on the homepage. Keep each response short and specific.',
};
const anchors = {
  'Mission & vision': 'our-purpose',
  'How we work': 'how-we-work',
  'Life at Mahaprabhu': 'life',
  'World map text': 'our-reach',
  'Questions & answers': 'questions',
  Emblem: 'our-emblem',
};
export default function AdminSettingsPage({ homepage = false }) {
  const [params] = useSearchParams();
  const [fields, schema] = useState({}),
    [values, set] = useState({}),
    [original, keep] = useState({}),
    [tab, choose] = useState(
      homepage ? (params.get('section') === 'map' ? 'World map text' : 'Homepage') : 'Company',
    ),
    [busy, wait] = useState(false),
    [uploads, uploading] = useState(0),
    [error, fail] = useState(''),
    [notice, say] = useState('');
  useEffect(() => {
    api
      .get('/admin/settings?schema=1')
      .then(({ data }) => {
        schema(data.fields);
        keep(data.values);
        set(data.values);
      })
      .catch((e) => fail(message(e)));
  }, []);
  const groups = homepage ? homeTabs : [...new Set(Object.values(fields).map((f) => f.group))],
    keys = Object.keys(fields).filter((k) => fields[k].group === tab);
  const changed = keys.filter((k) => values[k] !== original[k]);
  function update(key, v) {
    say('');
    set((old) => ({ ...old, [key]: v }));
  }
  async function submit(e) {
    e.preventDefault();
    wait(true);
    fail('');
    say('');
    try {
      const { data } = await api.put('/admin/settings', {
        settings: Object.fromEntries(changed.map((k) => [k, values[k]])),
      });
      set(data.values);
      keep(data.values);
      say(tab + ' settings saved.');
    } catch (e) {
      fail(message(e));
    } finally {
      wait(false);
    }
  }
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <small>Administration</small>
          <h1>{homepage ? 'Homepage' : 'Website settings'}</h1>
        </div>
        <a
          target="_blank"
          rel="noreferrer"
          className="desk-btn light"
          href={anchors[tab] ? '/#' + anchors[tab] : '/'}
        >
          View website <ArrowUpRight />
        </a>
      </div>
      <div className="desk-settings">
        <div className="admin-panel-card desk-tabs">
          {groups.map((g) => (
            <button
              className={g === tab ? 'selected' : ''}
              disabled={busy || uploads > 0}
              key={g}
              onClick={() => {
                if (
                  g !== tab &&
                  (!changed.length || window.confirm('Discard unsaved changes in ' + tab + '?'))
                ) {
                  set(original);
                  fail('');
                  say('');
                  choose(g);
                }
              }}
            >
              {g}
            </button>
          ))}
        </div>
        <form className="admin-form-card admin-panel-card" onSubmit={submit}>
          <div className="desk-scroll">
            <h2>{tab}</h2>
            <p>
              {hints[tab] ||
                (tab === 'Menu labels'
                  ? 'Keep navigation labels short to fit the header.'
                  : tab === 'Homepage'
                    ? 'The original Puri artwork and text appear when these fields are empty.'
                    : 'Empty fields use website defaults where available.')}
            </p>
            {tab === 'World map text' && (
              <Link className="home-section-hint" to="/admin/reach">
                Manage world map <ArrowUpRight />
              </Link>
            )}
            {Object.keys(fields).length === 0 && !error && <p role="status">Loading controls…</p>}
            {keys.length === 0 && Object.keys(fields).length > 0 && (
              <Alert>
                Deploy the updated Laravel settings files and clear the configuration cache to enable
                this section.
              </Alert>
            )}
            <div className="desk-fields">
              {keys.map((k) => {
                const { type, label } = fields[k],
                  props = {
                    name: k,
                    placeholder: companyCopy[k] || undefined,
                    value: values[k] ?? '',
                    disabled: busy,
                    onChange: (e) => update(k, e.target.value),
                  };
                return type === 'visibility' ? (
                  <label key={k} className="desk-toggle full">
                    <input
                      type="checkbox"
                      name={k}
                      disabled={busy}
                      checked={values[k] !== 'hide'}
                      onChange={(e) => update(k, e.target.checked ? 'show' : 'hide')}
                    />
                    {label}
                  </label>
                ) : type === 'image' ? (
                  <Upload
                    key={k}
                    label={label}
                    value={values[k]}
                    track={(n) => uploading((c) => c + n)}
                    onChange={(v) => update(k, v)}
                    disabled={busy}
                  />
                ) : (
                  <label className={'admin-field' + (type === 'textarea' ? ' full' : '')} key={k}>
                    {label}
                    {type === 'textarea' ? (
                      <textarea {...props} rows={tab === 'Company pages' ? 7 : 4} />
                    ) : (
                      <input type={type} {...props} />
                    )}
                  </label>
                );
              })}
            </div>
          </div>
          <Alert>{error}</Alert>
          <Alert ok>{notice}</Alert>
          <footer>
            <button
              className="desk-btn light"
              type="button"
              disabled={!changed.length || busy || !!uploads}
              onClick={() => {
                fail('');
                set(original);
              }}
            >
              Discard
            </button>
            <button className="desk-btn" disabled={!changed.length || busy || !!uploads}>
              <Save />
              {busy ? 'Saving…' : 'Save changes'}
            </button>
          </footer>
        </form>
      </div>
    </>
  );
}
