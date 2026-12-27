import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus, Save, Trash2, Pencil, Eye, EyeOff, MapPin, Settings2 } from 'lucide-react';
import api from '../../services/api';
import { message } from '../../components/tools';
import { Alert, Panel, Badge } from '../../components/Common';
import Atlas from '@shared/reach/Atlas';
import { summary, place, countText } from '@shared/reach/geometry';

const initial = { country: 'IND', region: '', visible: true, users: '' };
export default function ReachPage() {
  const [doc, set] = useState(null),
    [countries, fill] = useState({}),
    [error, fail] = useState(''),
    [notice, say] = useState(''),
    [busy, wait] = useState(false),
    [editor, edit] = useState(null),
    [selected, select] = useState(-1),
    [search, filter] = useState('');
  useEffect(() => {
    let active = true;
    api
      .get('/admin/reach')
      .then(({ data }) => {
        if (active) {
          set(data.map);
          fill(data.countries);
        }
      })
      .catch((err) => {
        if (active) fail(message(err));
      });
    return () => {
      active = false;
    };
  }, []);
  function open(kind, index = -1) {
    fail('');
    say('');
    const row = doc.locations[index] || { ...initial, lat: countries.IND.lat, lng: countries.IND.lng };
    edit({
      kind,
      index,
      values: kind === 'settings' ? { enabled: doc.enabled, as_of: doc.as_of || '' } : { ...row },
    });
  }
  function close() {
    if (!busy) {
      edit(null);
      fail('');
    }
  }
  async function save(changes) {
    wait(true);
    fail('');
    say('');
    try {
      const { data } = await api.put('/admin/reach', { ...doc, ...changes });
      set(data.map);
      select(-1);
      edit(null);
      say(
        data.map.enabled
          ? 'Map saved. Published locations are visible on the homepage.'
          : 'Map saved. The section is hidden.',
      );
    } catch (e) {
      fail(message(e));
    } finally {
      wait(false);
    }
  }
  function submit(e) {
    e.preventDefault();
    if (busy) return;
    const { kind, values, index } = editor;
    if (kind === 'settings') {
      save(values);
      return;
    }
    const rows = doc.locations.slice();
    if (kind === 'remove') rows.splice(index, 1);
    else if (index < 0) rows.push(values);
    else rows[index] = values;
    save({ locations: rows });
  }
  if (!doc)
    return (
      <>
        <h1>World map</h1>
        {error ? <Alert>{error}</Alert> : <p>Loading map…</p>}
      </>
    );
  const all = doc.locations.map((item, i) => ({
    ...item,
    country_name: countries[item.country].name,
    index: i,
  }));
  const visible = all.filter((item) => item.visible),
    stats = summary(visible);
  const list = all.filter((p) => place(p).toLowerCase().includes(search.trim().toLowerCase()));
  const v = editor?.values;
  function update(patch) {
    edit((old) => ({ ...old, values: { ...old.values, ...patch } }));
  }
  function changeCountry(code) {
    const { lat, lng } = countries[code];
    update({ country: code, lat, lng, region: '' });
  }
  const field = (k, label, props = {}) => (
    <label className="admin-field">
      {label}
      <input name={k} {...props} value={v[k] ?? ''} onChange={(e) => update({ [k]: e.target.value })} />
    </label>
  );
  const toggle = (k, label) => (
    <label className="desk-toggle">
      <input
        type="checkbox"
        name={k}
        checked={v[k]}
        onChange={(e) => update({ [k]: e.target.checked })}
      />
      {label}
    </label>
  );
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <small>Website · Homepage</small>
          <h1>World map</h1>
        </div>
        <div className="desk-actions">
          <a href="/#our-reach" className="desk-btn light" target="_blank" rel="noreferrer">
            View website <ArrowUpRight />
          </a>
          <button className="desk-btn light" disabled={busy} onClick={() => open('settings')}>
            <Settings2 />
            Map settings
          </button>
          <button
            className="desk-btn"
            disabled={busy || all.length >= 250}
            onClick={() => open('location')}
          >
            <Plus />
            Add location
          </button>
        </div>
      </div>
      {!editor && <Alert>{error}</Alert>}
      <Alert ok>{notice}</Alert>
      <div className="map-manager">
        <section className="admin-panel-card reach-chart">
          <div className="desk-card-head">
            <h2>Map preview</h2>
            <Badge value={doc.enabled ? 'Visible' : 'Hidden'} />
          </div>
          <div className="desk-map">
            <Atlas points={visible} selected={selected} onSelect={select} />
          </div>
          <div className="reach-meta">
            <strong>
              {visible.length} user {visible.length === 1 ? 'location' : 'locations'}
            </strong>
            <strong>
              {stats.countries} {stats.countries === 1 ? 'country' : 'countries'}
            </strong>
            {stats.people !== null && <strong>{countText(stats.people)}</strong>}
          </div>
          <p>
            {selected === -1
              ? 'Gold marks our Odisha base. Blue points represent user locations.'
              : place(visible[selected]) +
                (visible[selected].users ? ' · ' + countText(visible[selected].users) : '')}
          </p>
        </section>
        <aside className="admin-panel-card map-advice">
          <MapPin />
          <h2>Publish your reach</h2>
          <p>
            Enter confirmed locations using country totals or separate regions. Choose one approach per
            country to avoid counting a user twice.
          </p>
          <p>
            Use approximate coordinates and aggregate counts only. Leave the count blank to show just the
            location. The total appears when all published locations have counts.
          </p>
          <p>
            {doc.as_of ? 'Reporting date · ' + doc.as_of : 'Choose a reporting date in Map settings.'}
          </p>
          <Link to="/admin/homepage?section=map">
            Edit heading and introduction <ArrowUpRight />
          </Link>
        </aside>
      </div>
      <section className="admin-panel-card map-rows">
        <div className="desk-card-head">
          <h2>Locations</h2>
          <input
            aria-label="Search locations"
            type="search"
            placeholder="Search locations"
            value={search}
            onChange={(e) => filter(e.target.value)}
          />
        </div>
        {list.length ? (
          list.map((p) => (
            <div className="reach-row" key={p.index}>
              <button className="reach-name" disabled={busy} onClick={() => open('location', p.index)}>
                {place(p)}
                <small>
                  {p.lat}°, {p.lng}°
                </small>
              </button>
              <span>{p.users ? countText(p.users) : 'Count withheld'}</span>
              <Badge value={p.visible ? 'Visible' : 'Hidden'} />
              <div className="desk-actions">
                <button
                  className="tool-btn"
                  disabled={busy}
                  aria-label={(p.visible ? 'Hide ' : 'Show ') + place(p)}
                  title={p.visible ? 'Hide' : 'Show'}
                  onClick={() =>
                    save({
                      locations: doc.locations.map((row, i) =>
                        i === p.index ? { ...row, visible: !row.visible } : row,
                      ),
                    })
                  }
                >
                  {p.visible ? <EyeOff /> : <Eye />}
                </button>
                <button
                  className="tool-btn"
                  disabled={busy}
                  aria-label={'Edit ' + place(p)}
                  onClick={() => open('location', p.index)}
                >
                  <Pencil />
                </button>
                <button
                  className="tool-btn danger"
                  disabled={busy}
                  aria-label={'Remove ' + place(p)}
                  onClick={() => open('remove', p.index)}
                >
                  <Trash2 />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="admin-empty">
            {search
              ? 'No matching locations.'
              : 'Add your first user location. Until then, the map shows the company base only.'}
          </div>
        )}
      </section>
      {editor && (
        <Panel
          title={
            editor.kind === 'remove'
              ? 'Remove location?'
              : editor.kind === 'settings'
                ? 'Map settings'
                : editor.index < 0
                  ? 'Add location'
                  : 'Edit location'
          }
          subtitle="World map"
          onClose={close}
          small={editor.kind !== 'location'}
        >
          <form className="admin-form-card" onSubmit={submit}>
            <div className="desk-scroll reach-editor">
              {editor.kind === 'remove' ? (
                <p>Remove {place(all[editor.index])} and its count from the map?</p>
              ) : editor.kind === 'settings' ? (
                <>
                  {toggle('enabled', 'Show map on homepage')}
                  {field('as_of', 'Reporting date (optional)', { type: 'date' })}
                  <p>Hiding the section keeps your locations in the admin panel.</p>
                </>
              ) : (
                <>
                  <div className="desk-fields">
                    <label className="admin-field">
                      Country or territory
                      <select
                        name="country"
                        value={v.country}
                        onChange={(e) => changeCountry(e.target.value)}
                      >
                        {Object.entries(countries).map(([code, entry]) => (
                          <option key={code} value={code}>
                            {entry.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    {field('region', 'Region or city (optional)', {
                      maxLength: 70,
                      placeholder: 'Leave blank for country totals',
                    })}
                    {field('users', 'Number of users (optional)', {
                      type: 'number',
                      min: 1,
                      max: 1000000000,
                      step: 1,
                      placeholder: 'Leave blank to withhold',
                    })}
                    {toggle('visible', 'Publish this location')}
                  </div>
                  <p>
                    Choose a country to place its pin. Click the map or enter coordinates to fine-tune
                    it. Use a city or region centre, never a personal address.
                  </p>
                  <div className="desk-map">
                    <Atlas
                      points={[{ ...v, country_name: countries[v.country].name }]}
                      selected={0}
                      onPick={update}
                    />
                  </div>
                  <div className="desk-fields">
                    {field('lat', 'Latitude', {
                      required: true,
                      type: 'number',
                      step: 'any',
                      min: -60,
                      max: 86,
                    })}
                    {field('lng', 'Longitude', {
                      required: true,
                      type: 'number',
                      step: 'any',
                      min: -180,
                      max: 180,
                    })}
                  </div>
                </>
              )}
            </div>
            <Alert>{error}</Alert>
            <footer>
              <button type="button" className="desk-btn light" disabled={busy} onClick={close}>
                Cancel
              </button>
              <button className="desk-btn" disabled={busy} type="submit">
                {editor.kind === 'remove' ? <Trash2 /> : <Save />}
                {busy
                  ? 'Saving…'
                  : editor.kind === 'remove'
                    ? 'Remove location'
                    : editor.kind === 'settings'
                      ? 'Save settings'
                      : 'Save location'}
              </button>
            </footer>
          </form>
        </Panel>
      )}
    </>
  );
}
