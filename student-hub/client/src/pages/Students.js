import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import './Students.css';

const API   = 'http://localhost:5000/api/students';
const DEPTS = ['CSE', 'IT', 'ECE', 'MECH', 'CIVIL'];
const EMPTY = { name: '', dept: '', mark: '', email: '' };

const DEPT_CHIP = {
  CSE:  'chip-blue',
  IT:   'chip-purple',
  ECE:  'chip-green',
  MECH: 'chip-amber',
  CIVIL:'chip-gray',
};

function getGrade(mark) {
  if (mark >= 85) return { label: 'A', cls: 'chip-green' };
  if (mark >= 70) return { label: 'B', cls: 'chip-blue'  };
  if (mark >= 55) return { label: 'C', cls: 'chip-amber' };
  return           { label: 'D', cls: 'chip-red'   };
}

export default function Students() {
  // ── State
  const [students, setStudents]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [form, setForm]             = useState(EMPTY);
  const [formErr, setFormErr]       = useState({});
  const [open, setOpen]             = useState(false);
  const [editId, setEditId]         = useState(null);
  const [search, setSearch]         = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
 
  // ── useEffect: fetch on mount
  useEffect(() => { fetchStudents(); }, []);

  // ── useCallback: stable reference
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(API);
      setStudents(data);
    } catch {
      setError('Failed to load students');
    } finally {
      setLoading(false);
    }
  }, []);

  // ── useMemo: filtered list runs only when students/search/deptFilter changes
  const filtered = useMemo(() => {
    return students.filter(s => {
      const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                          s.dept.toLowerCase().includes(search.toLowerCase());
      const matchDept   = deptFilter === 'All' || s.dept === deptFilter;
      return matchSearch && matchDept;
    });
  }, [students, search, deptFilter]);

  // ── useMemo: stats
  const stats = useMemo(() => ({
    total:   students.length,
    avg:     students.length
               ? Math.round(students.reduce((s, x) => s + x.mark, 0) / students.length)
               : 0,
    toppers: students.filter(s => s.mark >= 85).length,
  }), [students]);

  // ── Controlled input — single handler for all fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (formErr[name]) setFormErr(prev => ({ ...prev, [name]: '' }));
  };

  // ── Validation
  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.dept)        errs.dept = 'Department is required';
    if (form.mark === '' || Number(form.mark) < 0 || Number(form.mark) > 100)
      errs.mark = 'Mark must be 0–100';
    setFormErr(errs);
    return Object.keys(errs).length === 0;
  };

  // ── Submit (create or update)
  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      if (editId) {
        const { data } = await axios.put(`${API}/${editId}`, form);
        setStudents(prev => prev.map(s => s._id === editId ? data : s));
      } else {
        const { data } = await axios.post(API, form);
        setStudents(prev => [data, ...prev]);
      }
      handleClose();
    } catch {
      setError('Failed to save student');
    }
  };

  // ── useCallback: delete
  const handleDelete = useCallback(async (id) => {
    if (!window.confirm('Delete this student?')) return;
    await axios.delete(`${API}/${id}`);
    setStudents(prev => prev.filter(s => s._id !== id));
  }, []);

  const openEdit = (student) => {
    setForm({ name: student.name, dept: student.dept,
              mark: student.mark, email: student.email || '' });
    setEditId(student._id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditId(null);
    setForm(EMPTY);
    setFormErr({});
  };

  return (
    <div className="container">

      {/* Stats row */}
      <div className="stats-row">
        <div className="stat-card" style={{ background: '#1a1a2e' }}>
          <div className="stat-num">{stats.total}</div>
          <div className="stat-lbl">Total Students</div>
        </div>
        <div className="stat-card" style={{ background: '#0f3460' }}>
          <div className="stat-num">{stats.avg}</div>
          <div className="stat-lbl">Average Mark</div>
        </div>
        <div className="stat-card" style={{ background: '#e94560' }}>
          <div className="stat-num">{stats.toppers}</div>
          <div className="stat-lbl">Distinction (≥ 85)</div>
        </div>
      </div>

      {/* Header */}
      <div className="page-header">
        <h1 className="page-title">Students</h1>
        <button className="btn btn-danger" onClick={() => setOpen(true)}>
          + Add Student
        </button>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <input
          className="form-input"
          placeholder="🔍  Search name or dept…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="form-select"
          value={deptFilter}
          onChange={e => setDeptFilter(e.target.value)}
        >
          {['All', ...DEPTS].map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-error">
          ⚠ {error}
          <button className="alert-close" onClick={() => setError('')}>✕</button>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div className="spinner" />
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎓</div>
          <p>No students found</p>
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map(s => {
            const grade = getGrade(Number(s.mark));
            return (
              <div className="card" key={s._id}>
                <div className="card-body">
                  <div className="student-card-top">
                    <div className="avatar">{s.name[0].toUpperCase()}</div>
                    <span className={`chip ${grade.cls}`}>Grade {grade.label}</span>
                  </div>
                  <h3 className="student-name">{s.name}</h3>
                  <span className={`chip ${DEPT_CHIP[s.dept] || 'chip-gray'}`}>{s.dept}</span>
                  <p className="student-mark">Mark: <strong>{s.mark}</strong> / 100</p>
                  {s.email && <p className="student-email">{s.email}</p>}
                </div>
                <hr className="divider" />
                <div className="card-footer">
                  <button className="btn btn-outline btn-sm" onClick={() => openEdit(s)}>✏ Edit</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(s._id)}>🗑 Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {open && (
        <div className="modal-backdrop" onClick={handleClose}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              {editId ? '✏ Edit Student' : '➕ Add New Student'}
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  className={`form-input ${formErr.name ? 'error' : ''}`}
                  name="name" value={form.name}
                  onChange={handleChange} placeholder="e.g. Priya S"
                />
                {formErr.name && <span className="form-error">{formErr.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Department</label>
                <select
                  className={`form-select ${formErr.dept ? 'error' : ''}`}
                  name="dept" value={form.dept} onChange={handleChange}
                >
                  <option value="">Select department…</option>
                  {DEPTS.map(d => <option key={d}>{d}</option>)}
                </select>
                {formErr.dept && <span className="form-error">{formErr.dept}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Mark (0–100)</label>
                <input
                  className={`form-input ${formErr.mark ? 'error' : ''}`}
                  type="number" name="mark" value={form.mark}
                  onChange={handleChange} min="0" max="100"
                />
                {formErr.mark && <span className="form-error">{formErr.mark}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Email (optional)</label>
                <input
                  className="form-input"
                  name="email" value={form.email}
                  onChange={handleChange} placeholder="student@college.edu"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={handleClose}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmit}>
                {editId ? 'Update Student' : 'Add Student'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
