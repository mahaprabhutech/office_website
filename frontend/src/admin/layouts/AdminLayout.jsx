import { useState, useEffect, useCallback } from 'react';
import { NavLink, Link, Outlet, Navigate, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Bell, LogOut, Search, ChevronRight } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { menu, roleModules } from '../config/navigation';
import { icons, groups, initials, nice, message } from '../components/tools';
import { Panel, Alert } from '../components/Common';
import api from '../services/api';
export default function AdminLayout() {
  const { user, logout } = useAuth(),
    { pathname } = useLocation(),
    current = pathname.split('/')[2];
  const allowed = menu.filter(([, , mod]) => (roleModules[user?.role] || ['all']).includes(mod));
  const [popup, open] = useState(''),
    [search, query] = useState(''),
    [dashboard, setData] = useState(null),
    [error, fail] = useState('');
  const refresh = useCallback(async () => {
    try {
      const { data } = await api.get('/admin/dashboard');
      setData(data);
      fail('');
    } catch (e) {
      fail(message(e));
    }
  }, []);
  useEffect(() => {
    open('');
    query('');
    refresh();
    function key(e) {
      if (e.key === 'Escape') open('');
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === 'k' &&
        !document.querySelector('dialog[open]')
      ) {
        e.preventDefault();
        open('search');
      }
    }
    window.addEventListener('keydown', key);
    window.addEventListener('focus', refresh);
    const timer = setInterval(() => {
      if (!document.hidden) refresh();
    }, 60000);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('focus', refresh);
      clearInterval(timer);
    };
  }, [pathname, refresh]);
  if (current && !allowed.find(([path]) => path === current))
    return <Navigate replace to="/admin/dashboard" />;
  const pending = dashboard?.pending || {},
    count = Object.values(pending).reduce((a, b) => a + b, 0);
  const links = (paths) => paths.map((id) => allowed.find((a) => a[0] === id)).filter(Boolean);
  const result = allowed.filter(([path, label]) =>
    popup === 'search'
      ? (label + ' ' + path).toLowerCase().includes(search.toLowerCase().trim())
      : pending[path],
  );
  const close = () => {
    open('');
    query('');
  };
  return (
    <div className={'admin-shell' + (popup === 'mobile' ? ' drawer-open' : '')}>
      {popup === 'mobile' && <button className="nav-shade" onClick={close} aria-label="Close menu" />}
      <aside className="admin-sidebar">
        <div className="desk-wordmark">
          <Link className="brand-logo" to="/">
            <img src="/art/brand-symbol.webp" alt="" />
            <span>
              Mahaprabhu<small>Tech Innovation</small>
            </span>
          </Link>
          <button aria-label="Close navigation" className="tool-btn nav-mobile" onClick={close}>
            <X />
          </button>
        </div>
        <nav aria-label="Admin navigation">
          {groups.map(([name, paths]) => {
            const entries = links(paths);
            return entries.length ? (
              <div key={name}>
                <small>{name}</small>
                {entries.map(([id, label]) => {
                  const Icon = icons[id];
                  return (
                    <NavLink key={id} onClick={close} to={'/admin/' + id}>
                      <Icon />
                      {label}
                      {pending[id] > 0 && <b>{pending[id]}</b>}
                    </NavLink>
                  );
                })}
              </div>
            ) : null;
          })}
        </nav>
        <button className="admin-logout" onClick={logout}>
          <LogOut />
          Sign out
        </button>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <button
            className="tool-btn nav-mobile"
            aria-label="Open navigation"
            onClick={() => open('mobile')}
          >
            <Menu />
          </button>
          <button className="desk-find" aria-label="Find a menu" onClick={() => open('search')}>
            <Search />
            <span>Find a menu…</span>
            <kbd>Ctrl K</kbd>
          </button>
          <a className="visit-site" href="/" target="_blank" rel="noreferrer">
            View website <ArrowUpRight />
          </a>
          <button
            className="tool-btn desk-bell"
            aria-label={'Notifications, ' + count + ' pending'}
            onClick={() => open('bell')}
          >
            <Bell />
            {count > 0 && <i />}
          </button>
          <div className="admin-user">
            <b>{initials(user.name)}</b>
            <span>
              {user.name}
              <small>{nice(user.role)}</small>
            </span>
          </div>
        </header>
        <div className="admin-content">
          <Alert>{error}</Alert>
          <Outlet
            key={pathname}
            context={{ dashboard, refresh, user, canWrite: user.role !== 'viewer' }}
          />
        </div>
      </section>
      {['search', 'bell'].includes(popup) && (
        <Panel
          small
          title={popup === 'search' ? 'Find a menu' : 'Notifications'}
          subtitle="Mahaprabhu Tech"
          onClose={close}
        >
          <div className="desk-palette">
            {popup === 'search' && (
              <input
                type="search"
                autoFocus
                aria-label="Search menus"
                placeholder="Type a menu name"
                value={search}
                onChange={(e) => query(e.target.value)}
              />
            )}
            {result.map(([id, title]) => {
              const Icon = icons[id];
              return (
                <Link
                  key={id}
                  onClick={close}
                  to={
                    '/admin/' +
                    id +
                    (popup === 'bell' ? '?state=' + (id === 'enquiries' ? 'new' : 'received') : '')
                  }
                >
                  <Icon />
                  {title}
                  {popup === 'bell' && ' · ' + pending[id] + ' new'}
                  <ChevronRight />
                </Link>
              );
            })}
            {!result.length && <p>{popup === 'search' ? 'No matching menu.' : 'No new submissions.'}</p>}
          </div>
        </Panel>
      )}
    </div>
  );
}
