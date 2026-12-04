import { useEffect, useState } from 'react';
import api from '../api/client.js';
import useSeo from '../hooks/useSeo.js';

/* ---------------- Login ---------------- */
function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await api.login(email, password);
      localStorage.setItem('token', res.token);
      onLogin(res.user);
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-card card">
      <h2 style={{ fontSize: '1.3rem' }}>Admin Login</h2>
      <p className="text-muted-x" style={{ fontSize: '0.9rem' }}>Authorized personnel only.</p>
      <form onSubmit={submit}>
        <div className="field mb-2">
          <label htmlFor="admin-email">Email</label>
          <input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field mb-2">
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p className="form-note err" role="alert">{error}</p>}
        <button className="btn btn-primary mt-2" type="submit" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}

/* ---------------- Project form ---------------- */
const EMPTY_PROJECT = {
  slug: '', title: '', category: '', status: 'in_progress',
  short_description: '', problem: '', objectives: '', features: '',
  technologies: '', my_contribution: '', github_url: '', demo_url: '',
  image: '', screenshots: '', sort_order: 0, visible: true,
};

function ProjectForm({ project, onSaved, onCancel }) {
  const [form, setForm] = useState(
    project
      ? {
          ...project,
          objectives: (project.objectives || []).join('\n'),
          features: (project.features || []).join('\n'),
          technologies: (project.technologies || []).join(', '),
          screenshots: (project.screenshots || []).join('\n'),
          visible: !!project.visible,
        }
      : { ...EMPTY_PROJECT }
  );
  const [note, setNote] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { url } = await api.uploadImage(file);
      setForm((f) => ({ ...f, image: url }));
    } catch (err) {
      setNote({ ok: false, text: err.message });
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setNote(null);
    const payload = { ...form, sort_order: parseInt(form.sort_order || 0, 10) };
    try {
      if (project) await api.updateProject(project.id, payload);
      else await api.createProject(payload);
      onSaved();
    } catch (err) {
      setNote({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="card mb-4">
      <h3 style={{ fontSize: '1.1rem' }}>{project ? `Edit: ${project.title}` : 'New Project'}</h3>
      <div className="form-grid">
        <div className="field">
          <label>Title</label>
          <input value={form.title} onChange={set('title')} required />
        </div>
        <div className="field">
          <label>Slug (lowercase-with-dashes)</label>
          <input value={form.slug} onChange={set('slug')} required pattern="[a-z0-9-]+" />
        </div>
        <div className="field">
          <label>Category</label>
          <input value={form.category} onChange={set('category')} required />
        </div>
        <div className="field">
          <label>Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            style={{ width: '100%', padding: '0.75rem 1rem', background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)' }}
          >
            <option value="completed">Completed</option>
            <option value="in_progress">In Progress</option>
            <option value="proposed">Proposed</option>
          </select>
        </div>
        <div className="field full">
          <label>Short Description</label>
          <input value={form.short_description} onChange={set('short_description')} required />
        </div>
        <div className="field full">
          <label>Problem Statement</label>
          <textarea rows="3" value={form.problem} onChange={set('problem')} />
        </div>
        <div className="field">
          <label>Objectives (one per line)</label>
          <textarea rows="4" value={form.objectives} onChange={set('objectives')} />
        </div>
        <div className="field">
          <label>Features (one per line)</label>
          <textarea rows="4" value={form.features} onChange={set('features')} />
        </div>
        <div className="field full">
          <label>Technologies (comma separated)</label>
          <input value={form.technologies} onChange={set('technologies')} />
        </div>
        <div className="field full">
          <label>My Contribution</label>
          <textarea rows="4" value={form.my_contribution} onChange={set('my_contribution')} />
        </div>
        <div className="field">
          <label>GitHub URL</label>
          <input type="url" value={form.github_url || ''} onChange={set('github_url')} />
        </div>
        <div className="field">
          <label>Live Demo URL</label>
          <input type="url" value={form.demo_url || ''} onChange={set('demo_url')} />
        </div>
        <div className="field">
          <label>Cover Image (URL or upload)</label>
          <input value={form.image || ''} onChange={set('image')} />
          <input type="file" accept="image/*" onChange={upload} className="mt-1" style={{ fontSize: '0.8rem', color: 'var(--muted)' }} />
        </div>
        <div className="field">
          <label>Screenshots (one URL per line)</label>
          <textarea rows="3" value={form.screenshots} onChange={set('screenshots')} />
        </div>
        <div className="field">
          <label>Sort Order</label>
          <input type="number" value={form.sort_order} onChange={set('sort_order')} />
        </div>
        <div className="field" style={{ alignSelf: 'end' }}>
          <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={form.visible}
              onChange={(e) => setForm({ ...form, visible: e.target.checked })}
              style={{ width: 'auto' }}
            />
            Visible on the public site
          </label>
        </div>
      </div>

      {note && (
        <p className={`form-note ${note.ok ? 'ok' : 'err'}`}>{note.text}</p>
      )}

      <div className="mt-3" style={{ display: 'flex', gap: '0.8rem' }}>
        <button className="btn btn-primary btn-sm" type="submit" disabled={busy}>
          {busy ? 'Saving…' : 'Save Project'}
        </button>
        <button className="btn btn-ghost btn-sm" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

/* ---------------- Messages panel ---------------- */
function MessagesPanel() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .messages()
      .then(setMessages)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const toggleRead = async (m) => {
    await api.markMessageRead(m.id, !m.is_read).catch(() => {});
    load();
  };

  const remove = async (m) => {
    if (!window.confirm(`Delete message from ${m.name}?`)) return;
    await api.deleteMessage(m.id).catch(() => {});
    load();
  };

  if (loading) return <div className="state-box"><i className="bi bi-arrow-repeat"></i>Loading messages…</div>;
  if (error) return <div className="state-box error"><i className="bi bi-exclamation-triangle"></i>{error}</div>;
  if (messages.length === 0) return <div className="state-box"><i className="bi bi-envelope"></i>No messages yet.</div>;

  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th>From</th><th>Subject</th><th>Received</th><th>Status</th><th></th>
        </tr>
      </thead>
      <tbody>
        {messages.map((m) => (
          <tr key={m.id} style={{ fontWeight: m.is_read ? 400 : 600 }}>
            <td>
              {m.name}
              <div className="text-muted-x" style={{ fontSize: '0.8rem', fontWeight: 400 }}>{m.email}</div>
            </td>
            <td style={{ maxWidth: 260 }}>{m.subject}</td>
            <td className="text-muted-x" style={{ fontWeight: 400, whiteSpace: 'nowrap' }}>
              {new Date(m.created_at).toLocaleDateString()}
            </td>
            <td style={{ fontWeight: 400 }}>
              <span className={`badge ${m.is_read ? 'badge-proposed' : 'badge-in_progress'}`}>
                {m.is_read ? 'Read' : 'Unread'}
              </span>
            </td>
            <td className="admin-actions" style={{ whiteSpace: 'nowrap', fontWeight: 400 }}>
              <button title="View / expand" onClick={() => alert(`From: ${m.name} <${m.email}>\nSubject: ${m.subject}\n\n${m.message}`)}>
                <i className="bi bi-eye"></i>
              </button>
              <button title="Toggle read" onClick={() => toggleRead(m)}>
                <i className={`bi ${m.is_read ? 'bi-envelope' : 'bi-envelope-open'}`}></i>
              </button>
              <button className="danger" title="Delete" onClick={() => remove(m)}>
                <i className="bi bi-trash"></i>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------------- Projects panel ---------------- */
function ProjectsPanel() {
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null); // null | 'new' | project
  const [error, setError] = useState(null);

  const load = () => {
    api
      .adminProjects()
      .then((p) => { setProjects(p); setError(null); })
      .catch((e) => setError(e.message));
  };

  useEffect(load, []);

  const remove = async (p) => {
    if (!window.confirm(`Delete project "${p.title}"? This cannot be undone.`)) return;
    await api.deleteProject(p.id).catch(() => {});
    load();
  };

  if (editing) {
    return (
      <ProjectForm
        project={editing === 'new' ? null : editing}
        onSaved={() => { setEditing(null); load(); }}
        onCancel={() => setEditing(null)}
      />
    );
  }

  if (error) return <div className="state-box error"><i className="bi bi-exclamation-triangle"></i>{error}</div>;
  if (projects.length === 0) {
    return (
      <div className="state-box">
        <i className="bi bi-folder2-open"></i>No projects yet.
        <p className="mt-2"><button className="btn btn-primary btn-sm" onClick={() => setEditing('new')}>Create the first project</button></p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-2" style={{ textAlign: 'right' }}>
        <button className="btn btn-primary btn-sm" onClick={() => setEditing('new')}>+ New Project</button>
      </div>
      <table className="admin-table">
        <thead>
          <tr><th>Title</th><th>Category</th><th>Status</th><th>Visible</th><th></th></tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td className="text-muted-x">{p.category}</td>
              <td><span className={`badge badge-${p.status}`}>{p.status}</span></td>
              <td>{p.visible ? 'Yes' : 'No'}</td>
              <td className="admin-actions" style={{ whiteSpace: 'nowrap' }}>
                <button title="Edit" onClick={() => setEditing(p)}><i className="bi bi-pencil"></i></button>
                <button className="danger" title="Delete" onClick={() => remove(p)}><i className="bi bi-trash"></i></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/* ---------------- Profile panel ---------------- */
function ProfilePanel({ profile, onSaved }) {
  const [form, setForm] = useState({ ...profile, id: undefined });
  const [note, setNote] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setNote(null);
    try {
      await api.updateProfile(form);
      onSaved(form);
      setNote({ ok: true, text: 'Profile updated.' });
    } catch (err) {
      setNote({ ok: false, text: err.message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="card">
      <div className="form-grid">
        <div className="field">
          <label>Name</label>
          <input value={form.name || ''} onChange={set('name')} required />
        </div>
        <div className="field">
          <label>Professional Title</label>
          <input value={form.title || ''} onChange={set('title')} />
        </div>
        <div className="field full">
          <label>Hero Statement</label>
          <input value={form.intro || ''} onChange={set('intro')} />
        </div>
        <div className="field full">
          <label>About (use blank lines between paragraphs)</label>
          <textarea rows="8" value={form.about || ''} onChange={set('about')} />
        </div>
        <div className="field">
          <label>Email</label>
          <input type="email" value={form.email || ''} onChange={set('email')} />
        </div>
        <div className="field">
          <label>Phone</label>
          <input value={form.phone || ''} onChange={set('phone')} />
        </div>
        <div className="field">
          <label>Location</label>
          <input value={form.location || ''} onChange={set('location')} />
        </div>
        <div className="field">
          <label>CV file (place the PDF in frontend/public)</label>
          <input value={form.cv_file || ''} onChange={set('cv_file')} placeholder="cv.pdf" />
        </div>
        <div className="field">
          <label>GitHub URL</label>
          <input type="url" value={form.github_url || ''} onChange={set('github_url')} />
        </div>
        <div className="field">
          <label>LinkedIn URL</label>
          <input type="url" value={form.linkedin_url || ''} onChange={set('linkedin_url')} />
        </div>
      </div>
      {note && <p className={`form-note ${note.ok ? 'ok' : 'err'}`}>{note.text}</p>}
      <button className="btn btn-primary mt-3" type="submit" disabled={busy}>
        {busy ? 'Saving…' : 'Save Profile'}
      </button>
    </form>
  );
}

/* ---------------- Admin shell ---------------- */
export default function Admin({ profile, setProfile }) {
  useSeo('Admin', 'Admin dashboard');
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      return null;
    }
  });
  const [tab, setTab] = useState('projects');

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user || null));
  }, [user]);

  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="admin-shell container-x">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ margin: 0 }}>Admin Dashboard</h2>
          <p className="text-muted-x" style={{ margin: 0 }}>Signed in as {user.email}</p>
        </div>
        <div>
          <a className="btn btn-ghost btn-sm" href="/" style={{ marginRight: '0.5rem' }}>View Site</a>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => {
              localStorage.removeItem('token');
              setUser(null);
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="admin-tabs mt-4">
        <button className={tab === 'projects' ? 'active' : ''} onClick={() => setTab('projects')}>Projects</button>
        <button className={tab === 'messages' ? 'active' : ''} onClick={() => setTab('messages')}>Messages</button>
        <button className={tab === 'profile' ? 'active' : ''} onClick={() => setTab('profile')}>Profile</button>
      </div>

      {tab === 'projects' && <ProjectsPanel />}
      {tab === 'messages' && <MessagesPanel />}
      {tab === 'profile' && <ProfilePanel profile={profile} onSaved={(f) => setProfile({ ...DEFAULTS(f) })} />}
    </div>
  );

  function DEFAULTS(f) {
    return f;
  }
}
