import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, firebaseConfigured } from '../lib/firebaseClient';
import { api } from '../lib/api';
import { markInternalBrowser } from '../lib/consent';
import { useAdminCollection } from '../lib/useAdminCollection';
import { downloadCsv } from '../lib/csv';
import { parseDemoPlan } from '../lib/demoPlan';
import { STATUSES, TEACH_STATUSES, GRADE_LABELS, EXPERIENCE_LABELS, ordinal } from '../constants/options';
import AdminLoginForm from '../components/AdminLoginForm';
import AdminStatsBar from '../components/AdminStatsBar';
import AdminToolbar from '../components/AdminToolbar';
import AdminTable from '../components/AdminTable';

const REG_COLUMNS = [
  { key: 'parentName', label: 'Parent', render: (r) => r.parentName },
  { key: 'phone', label: 'Phone', render: (r) => <a href={`tel:${r.phone}`}>{r.phone}</a> },
  { key: 'grade', label: 'Grade', render: (r) => `${ordinal(r.grade)} Std` },
  { key: 'subjects', label: 'Subjects', render: (r) => (r.subjects || []).map((s) => <span className="chip" key={s}>{s}</span>) },
  { key: 'source', label: 'Source', render: (r) => r.source || '—' },
  // What the parent chose in the homepage demo planner: their goal, when the
  // family is free, and the language to explain in. Blank for older records.
  {
    key: 'plan',
    label: 'Demo plan',
    render: (r) => {
      const { focus, time, lang } = parseDemoPlan(r.page);
      const parts = [focus && `Goal: ${focus}`, time && `Time: ${time}`, lang && `Explain in: ${lang}`].filter(Boolean);
      if (!parts.length) return '—';
      return parts.map((t) => <span className="chip" key={t}>{t}</span>);
    },
  },
];

const TEACH_COLUMNS = [
  { key: 'fullName', label: 'Name', render: (r) => r.fullName },
  { key: 'phone', label: 'Phone', render: (r) => <a href={`tel:${r.phone}`}>{r.phone}</a> },
  { key: 'email', label: 'Email', render: (r) => (r.email ? <a href={`mailto:${r.email}`}>{r.email}</a> : '—') },
  { key: 'subjects', label: 'Subjects', render: (r) => (r.subjects || []).map((s) => <span className="chip" key={s}>{s}</span>) },
  { key: 'grades', label: 'Grades', render: (r) => (r.grades || []).map((g) => GRADE_LABELS[g]).join(', ') },
  { key: 'experience', label: 'Experience', render: (r) => EXPERIENCE_LABELS[r.experience] || r.experience },
  { key: 'qualification', label: 'Qualification', render: (r) => r.qualification || '—' },
];

function filterRows(rows, query, status, searchableFields) {
  return rows.filter((r) => {
    if (status && (r.status || 'new') !== status) return false;
    if (!query) return true;
    const haystack = searchableFields.map((f) => String(r[f] ?? '')).join(' ').toLowerCase();
    return haystack.includes(query.toLowerCase());
  });
}

export default function AdminPage() {
  const [user, setUser] = useState(undefined);
  const [tab, setTab] = useState('registrations');
  const [regQuery, setRegQuery] = useState('');
  const [regStatus, setRegStatus] = useState('');
  const [teachQuery, setTeachQuery] = useState('');
  const [teachStatus, setTeachStatus] = useState('');

  useEffect(() => {
    if (!firebaseConfigured) { setUser(null); return; }
    return onAuthStateChanged(auth, setUser);
  }, []);

  // A signed-in browser belongs to staff: keep it out of Analytics from now on.
  useEffect(() => {
    if (user) markInternalBrowser();
  }, [user]);

  const reg = useAdminCollection(
    { list: api.listRegistrations, update: api.updateRegistration, remove: api.deleteRegistration },
    Boolean(user)
  );
  const teach = useAdminCollection(
    { list: api.listTeacherApplications, update: api.updateTeacherApplication, remove: api.deleteTeacherApplication },
    Boolean(user)
  );

  const activeError = tab === 'registrations' ? reg.error : teach.error;
  const authError = activeError?.includes('Not authorized')
    ? 'This account is not an admin for Viha Kids.'
    : activeError;

  const visibleReg = useMemo(
    () => filterRows(reg.rows, regQuery, regStatus, ['parentName', 'phone', 'subjects', 'grade', 'source', 'notes', 'page']),
    [reg.rows, regQuery, regStatus]
  );
  const visibleTeach = useMemo(
    () => filterRows(teach.rows, teachQuery, teachStatus, ['fullName', 'phone', 'email', 'subjects', 'experience', 'notes']),
    [teach.rows, teachQuery, teachStatus]
  );

  function exportRegCsv() {
    const headers = ['Date', 'Parent name', 'Phone', 'Grade', 'Subjects', 'Source', 'Goal', 'Preferred time', 'Explain in', 'Status', 'Notes'];
    const rows = visibleReg.map((r) => { const plan = parseDemoPlan(r.page); return [
      r.createdAt ? new Date(r.createdAt).toLocaleString() : '',
      r.parentName, r.phone, ordinal(r.grade) + ' Std', (r.subjects || []).join('; '),
      r.source || '', plan.focus, plan.time, plan.lang, STATUSES[r.status || 'new'], r.notes || '',
    ]; });
    downloadCsv(`vihakids-registrations-${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
  }

  function exportTeachCsv() {
    const headers = ['Date', 'Name', 'Phone', 'Email', 'Subjects', 'Grades', 'Experience', 'Qualification', 'Status', 'Notes'];
    const rows = visibleTeach.map((r) => [
      r.createdAt ? new Date(r.createdAt).toLocaleString() : '',
      r.fullName, r.phone, r.email || '', (r.subjects || []).join('; '),
      (r.grades || []).map((g) => GRADE_LABELS[g]).join('; '), EXPERIENCE_LABELS[r.experience] || r.experience,
      r.qualification || '', TEACH_STATUSES[r.status || 'new'], r.notes || '',
    ]);
    downloadCsv(`vihakids-teacher-applications-${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
  }

  // Firebase is restoring the saved sign-in. Show something instead of a
  // blank page; this usually takes well under a second.
  if (user === undefined) {
    return (
      <main className="admin-shell">
        <div className="wrap">
          <p className="admin-shell-loading">Checking sign-in…</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="admin-shell">
        <div className="wrap">
          <div className="admin-topbar">
            <Link to="/" className="admin-back-link">&larr; Back to home</Link>
          </div>
          <AdminLoginForm />
        </div>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <div className="wrap">
        <div className="admin-topbar">
          <Link to="/" className="admin-back-link">&larr; Back to home</Link>
          <strong>Viha Kids Admin</strong>
          <button type="button" className="btn btn-ghost" onClick={() => signOut(auth)}>Sign out</button>
        </div>

        {authError && <div className="hf-status show" role="alert">{authError}</div>}

        <div className="tabs">
          <button type="button" className={`tab${tab === 'registrations' ? ' active' : ''}`} onClick={() => setTab('registrations')}>
            Parent registrations
          </button>
          <button type="button" className={`tab${tab === 'teach' ? ' active' : ''}`} onClick={() => setTab('teach')}>
            Teacher applications
          </button>
        </div>

        {tab === 'registrations' && (
          <>
            <AdminStatsBar rows={reg.rows} highlightStatus="enrolled" highlightLabel="Enrolled" />
            <AdminToolbar
              query={regQuery} onQuery={setRegQuery}
              status={regStatus} onStatus={setRegStatus}
              statuses={STATUSES} onExport={exportRegCsv} onRefresh={reg.refresh}
            />
            {reg.loading ? <p>Loading…</p> : (
              <AdminTable rows={visibleReg} columns={REG_COLUMNS} statuses={STATUSES} onPatch={reg.patch} onDelete={reg.del} />
            )}
          </>
        )}

        {tab === 'teach' && (
          <>
            <AdminStatsBar rows={teach.rows} highlightStatus="hired" highlightLabel="Hired" />
            <AdminToolbar
              query={teachQuery} onQuery={setTeachQuery}
              status={teachStatus} onStatus={setTeachStatus}
              statuses={TEACH_STATUSES} onExport={exportTeachCsv} onRefresh={teach.refresh}
            />
            {teach.loading ? <p>Loading…</p> : (
              <AdminTable rows={visibleTeach} columns={TEACH_COLUMNS} statuses={TEACH_STATUSES} onPatch={teach.patch} onDelete={teach.del} />
            )}
          </>
        )}
      </div>
    </main>
  );
}
