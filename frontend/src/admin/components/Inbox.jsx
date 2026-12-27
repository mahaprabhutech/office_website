import { useEffect, useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { Download, Save, ChevronRight } from 'lucide-react';
import { Alert, Panel, Records, useList, Thumb, Badge } from './Common';
import { displayDate, message, nice, toLocal, media } from './tools';
import api from '../services/api';
const types = {
  enquiries: [
    'Enquiries',
    ['new', 'contacted', 'qualified', 'converted', 'closed'],
    ['assigned_to', 'follow_up_at'],
  ],
  quotations: [
    'Quotations',
    ['received', 'reviewing', 'proposal_sent', 'accepted', 'rejected', 'closed'],
    ['estimated_amount', 'proposal'],
  ],
  'job-applications': [
    'Job applications',
    ['received', 'shortlisted', 'interview', 'selected', 'rejected'],
    [],
  ],
};
export default function Inbox({ type }) {
  const { canWrite, refresh } = useOutletContext(),
    [params, setParams] = useSearchParams(),
    list = useList(type);
  const [label, statuses, extra] = types[type],
    base = '/admin/' + type;
  const [item, set] = useState(null),
    [people, assign] = useState([]),
    [busy, wait] = useState(false),
    [error, fail] = useState(''),
    [note, say] = useState('');
  useEffect(() => {
    let alive = true;
    if (type === 'enquiries')
      api
        .get('/admin/assignees')
        .then((r) => {
          if (alive) assign(r.data);
        })
        .catch((e) => fail(message(e)));
    return () => {
      alive = false;
    };
  }, [type]);
  useEffect(() => {
    let alive = true;
    const id = params.get('edit'),
      state = params.get('state');
    if (statuses.includes(state)) list.setFilter(state);
    if (id && /^\d+$/.test(id))
      api
        .get(base + '/' + id)
        .then((r) => {
          if (alive) open(r.data);
        })
        .catch((e) => {
          if (alive) fail(message(e));
        });
    return () => {
      alive = false;
    };
  }, [params, type]);
  function open(row) {
    fail('');
    say('');
    set({ ...row, follow_up_at: toLocal(row.follow_up_at) });
  }
  function close() {
    set(null);
    fail('');
    if (params.has('edit')) setParams({}, { replace: true });
  }
  const props = (k) => ({
    name: k,
    value: item[k] ?? '',
    onChange: (e) => set({ ...item, [k]: e.target.value }),
  });
  async function save(e) {
    e.preventDefault();
    wait(true);
    fail('');
    try {
      const body = Object.fromEntries(
        ['status', 'internal_notes', ...extra].map((k) => [k, item[k] ?? null]),
      );
      if (body.follow_up_at) body.follow_up_at = new Date(body.follow_up_at).toISOString();
      await api.put(base + '/' + item.id, body);
      close();
      say('Changes saved.');
      list.refresh();
      refresh();
    } catch (e) {
      fail(message(e));
    } finally {
      wait(false);
    }
  }
  async function download() {
    try {
      const { data } = await api.get(base + '/' + item.id + '/resume', { responseType: 'blob' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data);
      a.download = 'Resume-' + item.name + '.' + item.resume.split('.').pop();
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    } catch {
      fail('Could not download the résumé.');
    }
  }
  const subject = (r) => r.service || r.project_type || r.job?.title || '—';
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <small>Inbox</small>
          <h1>{label}</h1>
        </div>
      </div>
      <Alert ok>{note}</Alert>
      {!item && <Alert>{error}</Alert>}
      <Records
        label={label}
        list={list}
        filters={statuses.map((s) => [s])}
        columns={['Sender', 'Subject', 'Received', 'Status', 'Review']}
      >
        {list.rows?.data.map((row) => (
          <tr key={row.id}>
            <td>
              <button className="desk-person" onClick={() => open(row)}>
                <Thumb round item={row} />
                <span>
                  <strong>{row.name}</strong>
                  <small>{row.email}</small>
                </span>
              </button>
            </td>
            <td>{subject(row)}</td>
            <td>{displayDate(row.created_at)}</td>
            <td>
              <Badge value={row.status} />
            </td>
            <td>
              <button className="tool-btn" aria-label={'Review ' + row.name} onClick={() => open(row)}>
                <ChevronRight />
              </button>
            </td>
          </tr>
        ))}
      </Records>
      {item && (
        <Panel title={item.name} subtitle={label + ' · ' + displayDate(item.created_at)} onClose={close}>
          <form className="admin-form-card" onSubmit={save}>
            <div className="desk-scroll">
              <dl className="desk-fields">
                {Object.entries({ subject: subject(item), ...item })
                  .filter(
                    ([k, v]) =>
                      v != null &&
                      v !== '' &&
                      ![
                        'id',
                        'job_id',
                        'job',
                        'assignee',
                        'internal_notes',
                        'created_at',
                        'updated_at',
                        'attachment',
                        'resume',
                        'status',
                        'service',
                        'project_type',
                        ...extra,
                      ].includes(k),
                  )
                  .map(([k, v]) => (
                    <div
                      key={k}
                      className={['description', 'message', 'cover_letter'].includes(k) ? 'full' : ''}
                    >
                      <dt>{nice(k)}</dt>
                      <dd>
                        {Array.isArray(v) ? (
                          v.join(', ')
                        ) : k === 'expected_date' ? (
                          displayDate(v)
                        ) : k === 'email' ? (
                          <a href={'mailto:' + v}>{v}</a>
                        ) : k === 'mobile' ? (
                          <a href={'tel:' + v}>{v}</a>
                        ) : (
                          String(v)
                        )}
                      </dd>
                    </div>
                  ))}
              </dl>
              {item.resume && (
                <button type="button" className="desk-btn light" onClick={download}>
                  <Download />
                  Download résumé
                </button>
              )}
              {item.attachment && (
                <a className="desk-btn light" href={media(item.attachment)} download>
                  <Download />
                  Download attachment
                </a>
              )}
              <fieldset disabled={!canWrite || busy}>
                <legend>Review</legend>
                <div className="desk-fields">
                  <label className="admin-field">
                    Status
                    <select {...props('status')}>
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {nice(s)}
                        </option>
                      ))}
                    </select>
                  </label>
                  {type === 'enquiries' && (
                    <>
                      <label className="admin-field">
                        Assigned to
                        <select {...props('assigned_to')}>
                          <option value="">Unassigned</option>
                          {people.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="admin-field full">
                        Follow up
                        <input type="datetime-local" {...props('follow_up_at')} />
                      </label>
                    </>
                  )}
                  {type === 'quotations' && (
                    <>
                      <label className="admin-field">
                        Estimate (₹)
                        <input type="number" min="0" step=".01" {...props('estimated_amount')} />
                      </label>
                      <label className="admin-field full">
                        Proposal link or reference
                        <input {...props('proposal')} />
                      </label>
                    </>
                  )}
                  <label className="admin-field full">
                    Internal notes
                    <textarea {...props('internal_notes')} rows="4" maxLength="5000" />
                  </label>
                </div>
              </fieldset>
            </div>
            <Alert>{error}</Alert>
            <footer>
              <button type="button" className="desk-btn light" onClick={close}>
                Close
              </button>
              {canWrite && (
                <button type="submit" className="desk-btn" disabled={busy}>
                  <Save />
                  Save changes
                </button>
              )}
            </footer>
          </form>
        </Panel>
      )}
    </>
  );
}
