import { useState, useEffect } from 'react';
import { useSearchParams, useOutletContext } from 'react-router-dom';
import { Plus, Pencil, Trash2, ArrowUpRight, ArrowUp, ArrowDown, Eye, Save } from 'lucide-react';
import { Panel, Alert, Thumb, Badge, Records, Upload, useList } from '../../components/Common';
import {
  nouns,
  destinations,
  nice,
  message,
  toLocal,
  blocked,
  displayDate,
} from '../../components/tools';
import configs from '../../modules';
import accounts from '../../modules/users';
import api from '../../services/api';

const roles = {
  super_admin: 'Full access including super administrator accounts.',
  admin: 'Manage the site, inbox and regular accounts.',
  editor: 'Manage public content and media.',
  hr: 'Manage vacancies and applications.',
  sales: 'Manage enquiries and quotations.',
  viewer: 'Read-only access to content and submissions.',
};
function section([key, , kind]) {
  if (['image', 'document'].includes(kind)) return 'Media';
  if (['active', 'is_active', 'featured', 'sort_order', 'status', 'published_at'].includes(key))
    return 'Visibility & order';
  if (['website_url', 'ios_url', 'android_url', 'seo_title', 'seo_description'].includes(key))
    return 'Links & search';
  if (['problem_statement', 'solution_overview', 'project_plan'].includes(key) || kind === 'list')
    return 'Additional details';
  return 'Essentials';
}
function normalize(item, config) {
  const v = { ...config.defaults, ...item };
  for (const [k, , kind] of config.fields) {
    if (kind === 'list' && Array.isArray(v[k])) v[k] = v[k].join('\n');
    if (kind === 'date') v[k] = v[k]?.slice(0, 10);
    if (kind === 'datetime-local') v[k] = toLocal(v[k]);
  }
  return v;
}
export default function AdminContentPage(props) {
  return <Content key={props.type} {...props} />;
}
function Content({ type, title }) {
  const { user, canWrite, refresh } = useOutletContext(),
    [params, setParams] = useSearchParams();
  const path = type === 'team-members' ? 'team' : type === 'blog-posts' ? 'blog' : type,
    noun = nouns[path],
    account = type === 'users',
    blog = path === 'blog';
  const config = account ? accounts : configs[type],
    list = useList(type),
    base = '/admin/' + type;
  const [form, setForm] = useState(null),
    [removing, remove] = useState(null),
    [error, fail] = useState(''),
    [notice, say] = useState(''),
    [busy, saving] = useState(false),
    [uploads, uploading] = useState(0);
  const locked = busy || uploads > 0;
  const [original, setOriginal] = useState(null);
  function cancel() {
    if (
      !locked &&
      (readOnly ||
        JSON.stringify(original) === JSON.stringify(form) ||
        window.confirm('Discard your unsaved changes?'))
    )
      close();
  }
  const readOnly = !canWrite || (account && form?.role === 'super_admin' && user.role !== 'super_admin');
  const track = (delta) => uploading((n) => n + delta);
  function change(k, v) {
    setForm((old) => ({ ...old, [k]: v }));
  }
  function open(item = {}) {
    say('');
    fail('');
    const next = normalize(item, config);
    setOriginal(next);
    setForm(next);
  }
  function close() {
    if (locked) return;
    setForm(null);
    remove(null);
    fail('');
    if (params.size) setParams({}, { replace: true });
  }
  useEffect(() => {
    const id = params.get('edit');
    let alive = true;
    if (id && /^\d+$/.test(id))
      api
        .get(base + '/' + id)
        .then((r) => {
          if (alive) open(r.data);
        })
        .catch((e) => {
          if (alive) fail(message(e));
        });
    else if (params.has('new') && canWrite) open();
    return () => {
      alive = false;
    };
  }, [type, params]);
  async function save(e) {
    e.preventDefault();
    if (readOnly || locked) return;
    saving(true);
    fail('');
    say('');
    try {
      if (removing) await api.delete(base + '/' + removing.id);
      else {
        const body = {};
        for (const [k, , kind] of config.fields) {
          const v = form[k];
          if (k === 'password' && !v && form.id) continue;
          body[k] =
            kind === 'list'
              ? String(v || '')
                  .split('\n')
                  .map((v) => v.trim())
                  .filter(Boolean)
              : kind === 'checkbox'
                ? Boolean(v)
                : kind === 'datetime-local' && v
                  ? new Date(v).toISOString()
                  : (v ?? null);
        }
        if (form.slug) body.slug = form.slug;
        if (type === 'projects') body.images = (form.images || []).filter((photo) => photo.image);
        if (form.id) await api.put(base + '/' + form.id, body);
        else await api.post(base, body);
      }
      say(nice(noun) + (removing ? ' deleted.' : form.id ? ' updated.' : ' added.'));
      close();
      list.refresh();
      refresh();
    } catch (err) {
      fail(message(err));
    } finally {
      saving(false);
    }
  }
  function field([key, label, kind, required, options]) {
    if (['image', 'document'].includes(kind))
      return (
        <Upload
          key={key}
          label={label}
          value={form[key]}
          onChange={(v) => change(key, v)}
          track={track}
          disabled={readOnly}
          document={kind === 'document'}
        />
      );
    const props = {
      name: key,
      value: form[key] ?? '',
      required: required || (kind === 'password' && !form.id),
      disabled: account && form.id === user.id && ['role', 'is_active'].includes(key),
      onChange: (e) => change(key, e.target.value),
    };
    if (kind === 'checkbox')
      return (
        <label key={key} className="desk-toggle">
          <input
            {...props}
            type="checkbox"
            checked={Boolean(form[key])}
            onChange={(e) => change(key, e.target.checked)}
          />
          {key === 'active' && type !== 'testimonials' ? 'Visible on website' : label}
        </label>
      );
    const long = ['list', 'textarea'].includes(kind);
    return (
      <label key={key} className={'admin-field' + (long ? ' full' : '')}>
        <span>
          {label}
          {props.required ? ' *' : ''}
        </span>
        {long ? (
          <textarea {...props} rows={['description', 'content'].includes(key) ? 6 : 3} />
        ) : kind === 'select' ? (
          <select {...props}>
            {[...new Set([...(props.value ? [props.value] : []), ...options])]
              .filter((v) => v !== 'super_admin' || user.role === 'super_admin' || readOnly)
              .map((v) => (
                <option key={v} value={v}>
                  {nice(v)}
                </option>
              ))}
          </select>
        ) : (
          <input
            {...props}
            type={kind}
            min={['openings', 'rating'].includes(key) ? 1 : kind === 'number' ? 0 : undefined}
            max={key === 'rating' ? 5 : undefined}
            autoComplete={kind === 'password' ? 'new-password' : undefined}
            minLength={kind === 'password' ? 8 : undefined}
          />
        )}
        {key === 'role' && <small>{roles[props.value]}</small>}
        {kind === 'password' && (
          <small>
            {form.id ? 'Leave blank to keep the current password.' : 'At least 8 characters.'}
          </small>
        )}
        {key === 'sort_order' && <small>Smaller numbers appear first.</small>}
      </label>
    );
  }
  const photos = form?.images || [];
  const editPhoto = (i, k, v) =>
    setForm((old) => ({ ...old, images: old.images.map((p, j) => (j === i ? { ...p, [k]: v } : p)) }));
  function move(i, j) {
    const next = photos.slice();
    next.splice(j, 0, next.splice(i, 1)[0]);
    change('images', next);
  }
  const add = canWrite ? (
    <button className="desk-btn" onClick={() => open()}>
      <Plus />
      Add {noun}
    </button>
  ) : null;
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <small>{account ? 'Administration' : 'Website content'}</small>
          <h1>{title}</h1>
        </div>
        <div className="desk-actions">
          {destinations[path] && (
            <a className="desk-btn light" href={destinations[path]} target="_blank" rel="noreferrer">
              View page
              <ArrowUpRight />
            </a>
          )}
          {add}
        </div>
      </div>
      <Alert ok>{notice}</Alert>
      {!form && !removing && <Alert>{error}</Alert>}
      <Records
        label={title}
        list={list}
        filters={
          blog
            ? [['draft'], ['published']]
            : [
                ['1', 'Active'],
                ['0', 'Inactive'],
              ]
        }
        columns={[
          account ? 'User' : nice(noun),
          account ? 'Role' : blog ? 'Publish date' : 'Details',
          'Status',
          'Actions',
        ]}
        emptyAction={add}
      >
        {list.rows?.data.map((row) => {
          const name = row[config.titleField],
            active = account ? row.is_active : row.active;
          const fixed = account && row.role === 'super_admin' && user.role !== 'super_admin';
          return (
            <tr key={row.id}>
              <td>
                <button className="desk-person" onClick={() => open(row)}>
                  <Thumb item={row} round={path === 'team' || account} />
                  <span>
                    <strong>{name}</strong>
                    <small>{row[config.subtitleField]}</small>
                  </span>
                </button>
              </td>
              <td>
                {account
                  ? nice(row.role)
                  : blog
                    ? displayDate(row.published_at)
                    : row.project_status ||
                      (path === 'jobs' ? row.applications_count + ' applications' : row.department) ||
                      (row.rating
                        ? row.rating + ' / 5'
                        : row.featured
                          ? 'Featured'
                          : 'Order ' + (row.sort_order ?? 0))}
              </td>
              <td>
                <Badge
                  value={
                    blog
                      ? row.status === 'published' && Date.parse(row.published_at) > Date.now()
                        ? 'scheduled'
                        : row.status
                      : path === 'projects' && blocked(row)
                        ? 'Excluded'
                        : active
                          ? account
                            ? 'Active'
                            : 'Visible'
                          : account
                            ? 'Inactive'
                            : 'Hidden'
                  }
                />
              </td>
              <td>
                <div className="desk-actions">
                  <button
                    className="tool-btn"
                    aria-label={(canWrite && !fixed ? 'Edit ' : 'View ') + name}
                    onClick={() => open(row)}
                  >
                    {canWrite && !fixed ? <Pencil /> : <Eye />}
                  </button>
                  {canWrite && (!account || (row.id !== user.id && row.role !== 'super_admin')) && (
                    <button
                      className="tool-btn danger"
                      aria-label={'Delete ' + name}
                      onClick={() => {
                        fail('');
                        remove(row);
                      }}
                    >
                      <Trash2 />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          );
        })}
      </Records>
      {form && (
        <Panel
          subtitle={title}
          title={(readOnly ? 'View ' : form.id ? 'Edit ' : 'Add ') + noun}
          onClose={cancel}
        >
          <form className="admin-form-card" onSubmit={save}>
            <div className="desk-scroll">
              {path === 'projects' && blocked(form) && (
                <Alert>
                  This project is excluded from the public website by the existing visibility rule.
                </Alert>
              )}
              {['Essentials', 'Visibility & order', 'Media', 'Additional details', 'Links & search'].map(
                (group) => {
                  const fields = config.fields.filter((f) => section(f) === group);
                  return fields.length ? (
                    <fieldset disabled={readOnly || busy} key={group}>
                      <legend>{group}</legend>
                      <div className="desk-fields">{fields.map(field)}</div>
                      {path === 'projects' && group === 'Media' && (
                        <div className="desk-gallery">
                          <h3>Project gallery</h3>
                          {photos.map((photo, i) => (
                            <div key={photo.id || 'new' + i}>
                              <Upload
                                disabled={readOnly || uploads > 0}
                                label={'Gallery image ' + (i + 1)}
                                value={photo.image}
                                onChange={(v) => editPhoto(i, 'image', v)}
                                track={track}
                              />
                              <label className="admin-field">
                                <span>Caption</span>
                                <input
                                  value={photo.caption || ''}
                                  onChange={(e) => editPhoto(i, 'caption', e.target.value)}
                                />
                              </label>
                              <div className="desk-actions">
                                <button
                                  type="button"
                                  className="tool-btn"
                                  disabled={!i || locked}
                                  onClick={() => move(i, i - 1)}
                                  aria-label="Move up"
                                >
                                  <ArrowUp />
                                </button>
                                <button
                                  type="button"
                                  className="tool-btn"
                                  disabled={i === photos.length - 1 || locked}
                                  onClick={() => move(i, i + 1)}
                                  aria-label="Move down"
                                >
                                  <ArrowDown />
                                </button>
                                <button
                                  type="button"
                                  className="tool-btn danger"
                                  disabled={locked}
                                  onClick={() =>
                                    change(
                                      'images',
                                      photos.filter((_, j) => j !== i),
                                    )
                                  }
                                  aria-label="Delete gallery entry"
                                >
                                  <Trash2 />
                                </button>
                              </div>
                            </div>
                          ))}
                          <button
                            className="desk-btn light"
                            type="button"
                            disabled={locked || photos.length >= 60}
                            onClick={() => change('images', [...photos, { image: '', caption: '' }])}
                          >
                            <Plus />
                            Add gallery image
                          </button>
                        </div>
                      )}
                    </fieldset>
                  ) : null;
                },
              )}
            </div>
            <Alert>{error}</Alert>
            <footer>
              <button type="button" className="desk-btn light" disabled={locked} onClick={cancel}>
                {readOnly ? 'Close' : 'Cancel'}
              </button>
              {!readOnly && (
                <button type="submit" className="desk-btn" disabled={locked}>
                  <Save />
                  {busy ? 'Saving…' : uploads ? 'Uploading…' : 'Save ' + noun}
                </button>
              )}
            </footer>
          </form>
        </Panel>
      )}
      {removing && (
        <Panel small title={'Delete ' + noun + '?'} subtitle={title} onClose={close}>
          <form onSubmit={save} className="admin-form-card">
            <div className="desk-scroll">
              “{removing[config.titleField]}” will be removed permanently.
              {path === 'jobs' ? ' Vacancies with applications must be hidden instead.' : ''}
            </div>
            <Alert>{error}</Alert>
            <footer>
              <button type="button" className="desk-btn light" onClick={close}>
                Cancel
              </button>
              <button disabled={busy} className="desk-btn">
                Delete {noun}
              </button>
            </footer>
          </form>
        </Panel>
      )}
    </>
  );
}
