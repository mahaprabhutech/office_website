import { Link, useOutletContext } from 'react-router-dom';
import { Plus, UserPlus, ArrowUpRight, ArrowRight, CalendarDays, ChevronRight } from 'lucide-react';
import { icons, displayDate, blocked } from '../../components/tools';
import { Empty, Thumb, Badge } from '../../components/Common';
const labels = {
  projects: 'Projects',
  team: 'Team members',
  services: 'Services',
  blog: 'Articles',
  enquiries: 'Enquiries',
  quotations: 'Quotations',
  'job-applications': 'Applications',
  jobs: 'Vacancies',
  testimonials: 'Testimonials',
};
const href = (id) => '/admin/' + id;
export default function AdminDashboardPage() {
  const { dashboard: d, canWrite, user } = useOutletContext();
  if (!d) return <h1>Dashboard</h1>;
  const m = { ...d.metrics, blog: d.metrics.posts, 'job-applications': d.metrics.job_applications };
  const visible = (ids) => ids.filter((id) => m[id] != null);
  const items = visible([
    'projects',
    'team',
    'enquiries',
    'job-applications',
    'services',
    'blog',
    'jobs',
    'quotations',
  ]).slice(0, 4);
  const records = [
    ['enquiries', d.recent_enquiries],
    ['quotations', d.recent_quotations],
    ['job-applications', d.recent_applications],
  ]
    .flatMap(([path, rows]) => (rows || []).map((r) => ({ ...r, path })))
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .slice(0, 6);
  const content = visible(['services', 'blog', 'testimonials', 'jobs']);
  const pending = Object.values(d.pending).reduce((a, b) => a + b, 0);
  return (
    <>
      <section className="desk-welcome">
        <small>
          <CalendarDays />
          {displayDate(new Date())}
        </small>
        <h1>
          {user.name === 'Super Administrator' ? (
            <>
              Website <em>overview</em>
            </>
          ) : (
            <>
              Welcome back, <em>{user.name.split(' ')[0]}</em>
            </>
          )}
        </h1>
        <p>
          {!canWrite
            ? 'You have read-only access to this workspace.'
            : pending
              ? pending +
                ' new ' +
                (pending === 1 ? 'submission needs' : 'submissions need') +
                ' your attention.'
              : 'Here’s what’s happening on your website.'}
        </p>
        <div className="desk-actions">
          {canWrite && m.projects != null ? (
            <>
              <Link to="/admin/projects?new=1" className="desk-btn">
                <Plus />
                Add project
              </Link>
              <Link to="/admin/team?new=1" className="desk-btn glass">
                <UserPlus />
                Add team member
              </Link>
            </>
          ) : (
            <Link className="desk-btn" to={href(items[0])}>
              View {labels[items[0]]?.toLowerCase()}
              <ArrowRight />
            </Link>
          )}
        </div>
      </section>
      <section className="desk-metrics">
        {items.map((id) => {
          const Icon = icons[id];
          return (
            <Link key={id} to={href(id)} className="admin-panel-card">
              <i>
                <Icon />
              </i>
              <span>
                {labels[id]}
                <strong>{m[id]}</strong>
              </span>
              <ArrowUpRight />
            </Link>
          );
        })}
      </section>
      {d.projects && (
        <div className="desk-two">
          <section className="admin-panel-card">
            <div className="desk-card-head">
              <h2>Project overview</h2>
              <Link to="/admin/projects">
                View all <ArrowRight />
              </Link>
            </div>
            {d.projects.length ? (
              d.projects.map((item) => (
                <Link className="desk-line" key={item.id} to={href('projects') + '?edit=' + item.id}>
                  <Thumb item={item} />
                  <span>
                    {item.title}
                    <small>{item.category}</small>
                  </span>
                  <Badge value={blocked(item) ? 'Excluded' : item.active ? 'Visible' : 'Hidden'} />
                  <ChevronRight />
                </Link>
              ))
            ) : (
              <Empty text="No projects yet" />
            )}
          </section>
          <section className="admin-panel-card">
            <div className="desk-card-head">
              <h2>Website content</h2>
            </div>
            {content.map((id) => {
              const Icon = icons[id];
              return (
                <Link className="desk-line short" to={href(id)} key={id}>
                  <Icon />
                  <span>{labels[id]}</span>
                  <strong>{m[id]}</strong>
                  <ChevronRight />
                </Link>
              );
            })}
          </section>
        </div>
      )}
      {Object.keys(d.pending).length > 0 && (
        <section className="admin-panel-card">
          <div className="desk-card-head">
            <h2>Recent submissions</h2>
            <small>{pending} new</small>
          </div>
          {records.length ? (
            records.map((item) => (
              <Link
                key={item.path + item.id}
                className="desk-line"
                to={href(item.path) + '?edit=' + item.id}
              >
                <Thumb round item={item} />
                <span>
                  {item.name}
                  <small>
                    {labels[item.path]} ·{' '}
                    {item.service || item.project_type || item.job?.title || 'Website'}
                  </small>
                </span>
                <time>{displayDate(item.created_at)}</time>
                <Badge value={item.status} />
                <ChevronRight />
              </Link>
            ))
          ) : (
            <Empty text="No submissions yet">
              <p>New website requests will appear here.</p>
            </Empty>
          )}
        </section>
      )}
    </>
  );
}
