import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './Notes.css';

const API      = 'http://localhost:5000/api/notes';
const SUBJECTS = ['General', 'React JS', 'Node.js', 'MongoDB', 'Express', 'DSA', 'DBMS'];
const EMPTY    = { title: '', content: '', subject: 'General' };

const SUBJECT_CHIP = {
  'React JS': 'chip-blue',
  'Node.js':  'chip-green',
  'MongoDB':  'chip-amber',
  'Express':  'chip-purple',
  'DSA':      'chip-red',
  'DBMS':     'chip-blue',
  'General':  'chip-gray',
};

export default function Notes() {
  const [notes, setNotes]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [form, setForm]         = useState(EMPTY);
  const [formErr, setFormErr]   = useState({});
  const [open, setOpen]         = useState(false);
  const [editId, setEditId]     = useState(null);

  useEffect(() => { fetchNotes(); }, []);

  const fetchNotes = useCallback(async () => {
    try {
      const { data } = await axios.get(API);
      setNotes(data);
    } catch {
      setError('Failed to load notes');
    } finally {
      setLoading(false);
    }
  }, []);

  // Controlled input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (formErr[name]) setFormErr(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim())   errs.title   = 'Title is required';
    if (!form.content.trim()) errs.content = 'Content is required';
    setFormErr(errs);
    return !Object.keys(errs).length;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      if (editId) {
        const { data } = await axios.put(`${API}/${editId}`, form);
        setNotes(prev => prev.map(n => n._id === editId ? data : n));
      } else {
        const { data } = await axios.post(API, form);
        setNotes(prev => [data, ...prev]);
      }
      handleClose();
    } catch {
      setError('Failed to save note');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    await axios.delete(`${API}/${id}`);
    setNotes(prev => prev.filter(n => n._id !== id));
  };

  const openEdit = (note) => {
    setForm({ title: note.title, content: note.content, subject: note.subject });
    setEditId(note._id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false); setEditId(null);
    setForm(EMPTY); setFormErr({});
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">
          Study Notes
          <span className="chip chip-gray" style={{ marginLeft: 10, fontSize: 13 }}>
            {notes.length}
          </span>
        </h1>
        <button className="btn btn-primary" onClick={() => setOpen(true)}>
          + New Note
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          ⚠ {error}
          <button className="alert-close" onClick={() => setError('')}>✕</button>
        </div>
      )}

      {loading ? (
        <div className="spinner" />
      ) : notes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <p>No notes yet — add your first one!</p>
        </div>
      ) : (
        <div className="grid-3">
          {notes.map(n => (
            <div className="card note-card" key={n._id}>
              <div className="card-body">
                <span className={`chip ${SUBJECT_CHIP[n.subject] || 'chip-gray'}`}>
                  {n.subject}
                </span>
                <h3 className="note-title">{n.title}</h3>
                <p className="note-content">{n.content}</p>
              </div>
              <hr className="divider" />
              <div className="card-footer">
                <button className="btn btn-outline btn-sm" onClick={() => openEdit(n)}>✏ Edit</button>
                <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(n._id)}>🗑 Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {open && (
        <div className="modal-backdrop" onClick={handleClose}>
          <div className="modal" style={{ maxWidth: 520 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              {editId ? '✏ Edit Note' : '📝 New Study Note'}
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  className={`form-input ${formErr.title ? 'error' : ''}`}
                  name="title" value={form.title}
                  onChange={handleChange} placeholder="e.g. useEffect explained"
                />
                {formErr.title && <span className="form-error">{formErr.title}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <select
                  className="form-select"
                  name="subject" value={form.subject} onChange={handleChange}
                >
                  {SUBJECTS.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Content</label>
                <textarea
                  className={`form-textarea ${formErr.content ? 'error' : ''}`}
                  name="content" value={form.content}
                  onChange={handleChange}
                  placeholder="Write your study notes here…"
                />
                {formErr.content && <span className="form-error">{formErr.content}</span>}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={handleClose}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmit}>
                {editId ? 'Update Note' : 'Save Note'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
