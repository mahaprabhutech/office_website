import { useEffect, useRef, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Search,
  Inbox,
  UploadCloud,
  Trash2,
  FileText,
  LoaderCircle,
} from 'lucide-react';
import { media, message, nice, initials } from './tools';
import api from '../services/api';

export function Panel({ title, subtitle, onClose, children, small = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={'desk-dialog' + (small ? ' compact-dialog' : '')}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="desk-dialog-body">
        <header>
          <div>
            <small>{subtitle}</small>
            <h2>{title}</h2>
          </div>
          <button type="button" className="tool-btn" aria-label="Close" onClick={onClose}>
            <X />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
export function Alert({ children, ok = false }) {
  return children ? (
    <div role={ok ? 'status' : 'alert'} className={'admin-alert' + (ok ? ' ok' : '')}>
      {children}
    </div>
  ) : null;
}
export function Empty({ text = 'No records yet', children }) {
  return (
    <div className="admin-empty">
      <Inbox />
      <h3>{text}</h3>
      {children}
    </div>
  );
}
export function Badge({ value }) {
  return (
    <span className={'desk-badge state-' + String(value).toLowerCase().replaceAll(' ', '-')}>
      {nice(value)}
    </span>
  );
}
export function Thumb({ item, round = false }) {
  const url = media(
    item.photo || item.logo_image || item.cover_image || item.featured_image || item.image,
  );
  return (
    <span className={'desk-thumb' + (round ? ' circle' : '')}>
      {url ? <img src={url} alt="" /> : initials(item.name || item.title)}
    </span>
  );
}
export function useList(type) {
  const [search, query] = useState(''),
    [state, filter] = useState(''),
    [page, goto] = useState(1),
    [rows, setRows] = useState(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(true),
    [version, bump] = useState(0);
  useEffect(() => {
    const ctl = new AbortController();
    setBusy(true);
    setError('');
    const timer = setTimeout(
      async () => {
        try {
          const { data } = await api.get('/admin/' + type, {
            params: { page, q: search.trim(), state, limit: 10 },
            signal: ctl.signal,
          });
          if (ctl.signal.aborted) return;
          if (page > data.last_page) {
            goto(data.last_page);
            return;
          }
          setRows(data);
        } catch (e) {
          if (!ctl.signal.aborted) setError(message(e));
        } finally {
          if (!ctl.signal.aborted) setBusy(false);
        }
      },
      search ? 240 : 0,
    );
    return () => {
      clearTimeout(timer);
      ctl.abort();
    };
  }, [type, page, search, state, version]);
  return {
    search,
    state,
    page,
    rows,
    busy,
    error,
    setSearch: (v) => {
      query(v);
      goto(1);
    },
    setFilter: (v) => {
      filter(v);
      goto(1);
    },
    goto,
    refresh: () => bump((n) => n + 1),
  };
}
export function Records({ list, filters, columns, children, emptyAction, label }) {
  const { search, state, page, rows, busy, error, goto } = list;
  return (
    <section className="admin-panel-card">
      <div className="desk-filters">
        <label className="search-box">
          <Search />
          <input
            type="search"
            aria-label={'Search ' + label}
            placeholder={'Search ' + label.toLowerCase()}
            value={search}
            onChange={(e) => list.setSearch(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter by status"
          value={state}
          onChange={(e) => list.setFilter(e.target.value)}
        >
          <option value="">All statuses</option>
          {filters.map(([v, l]) => (
            <option key={v} value={v}>
              {l || nice(v)}
            </option>
          ))}
        </select>
      </div>
      {error ? (
        <>
          <Alert>{error}</Alert>
          <button className="desk-btn light" onClick={list.refresh}>
            Retry
          </button>
        </>
      ) : busy ? (
        <div className="admin-empty" role="status">
          Loading records…
        </div>
      ) : rows?.data?.length ? (
        <>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  {columns.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>{children}</tbody>
            </table>
          </div>
          <div className="desk-pager">
            <span>
              {rows.from}–{rows.to} of {rows.total}
            </span>
            <button
              className="tool-btn"
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => goto(page - 1)}
            >
              <ChevronLeft />
            </button>
            Page {page} of {rows.last_page}
            <button
              className="tool-btn"
              aria-label="Next page"
              disabled={page >= rows.last_page}
              onClick={() => goto(page + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </>
      ) : (
        <Empty text={search || state ? 'No matches found' : 'No ' + label.toLowerCase() + ' yet'}>
          {search || state ? (
            <button
              className="desk-btn light"
              onClick={() => {
                list.setFilter('');
                list.setSearch('');
              }}
            >
              Clear filters
            </button>
          ) : (
            emptyAction
          )}
        </Empty>
      )}
    </section>
  );
}
export function Upload({ value, onChange, label, document = false, track, disabled = false }) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState('');
  async function upload(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 5120 * 1024) {
      setError('Choose a file smaller than 5 MB.');
      return;
    }
    setBusy(true);
    setError('');
    track?.(1);
    try {
      const body = new FormData();
      body.append('kind', document ? 'document' : 'image');
      body.append('file', file);
      const { data } = await api.post('/admin/media', body);
      onChange(data.path);
    } catch (err) {
      setError(message(err));
    } finally {
      setBusy(false);
      track?.(-1);
    }
  }
  return (
    <div className="admin-field upload-field">
      <span>{label}</span>
      <div className="upload-box">
        {value && (document ? <FileText /> : <img src={media(value)} alt={label + ' preview'} />)}
        <label>
          {busy ? <LoaderCircle /> : <UploadCloud />}
          {busy ? 'Uploading…' : value ? 'Replace' : 'Upload'}
          <input
            type="file"
            aria-label={label}
            accept={document ? 'application/pdf' : 'image/png,image/webp,image/jpeg'}
            onChange={upload}
            disabled={busy || disabled}
          />
        </label>
        {value && (
          <button
            type="button"
            className="tool-btn danger"
            disabled={busy || disabled}
            aria-label={'Remove ' + label}
            onClick={() => onChange('')}
          >
            <Trash2 />
          </button>
        )}
      </div>
      <details>
        <summary>Use a link or file path</summary>
        <input
          type="text"
          aria-label={label + ' path'}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          disabled={busy || disabled}
        />
      </details>
      <small>{document ? 'PDF' : 'JPG, PNG or WebP'} · Up to 5 MB</small>
      <Alert>{error}</Alert>
    </div>
  );
}
