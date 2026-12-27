import { useEffect, useState } from 'react';
import { ArrowUpRight, Save } from 'lucide-react';
import { Alert, Upload } from '../../components/Common';
import { message } from '../../components/tools';
import api from '../../services/api';
export default function AdminSettingsPage() {
  const [fields, schema] = useState({}),
    [values, set] = useState({}),
    [original, keep] = useState({}),
    [tab, choose] = useState('Company'),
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
  const groups = [...new Set(Object.values(fields).map((f) => f.group))],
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
          <h1>Website settings</h1>
        </div>
        <a target="_blank" rel="noreferrer" className="desk-btn light" href="/">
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
              {tab === 'Menu labels'
                ? 'Keep navigation labels short to fit the header.'
                : tab === 'Homepage'
                  ? 'The original Puri artwork and text appear when these fields are empty.'
                  : 'Empty fields use website defaults where available.'}
            </p>
            <div className="desk-fields">
              {keys.map((k) => {
                const { type, label } = fields[k],
                  props = {
                    name: k,
                    value: values[k] ?? '',
                    disabled: busy,
                    onChange: (e) => update(k, e.target.value),
                  };
                return type === 'image' ? (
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
                      <textarea {...props} rows={tab === 'Company pages' ? 7 : 3} />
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
