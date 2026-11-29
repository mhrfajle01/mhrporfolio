import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useCollection } from '../../hooks/useCollection';
import { createDoc, updateDocById, deleteDocById } from '../../services/firebase/firestoreService';
import { slugify } from '../../utils/formatters';
import ConfirmModal from '../../components/ConfirmModal';

export default function AdminCrudManager({ title, collectionName, fields, columns, sortField = 'createdAt' }) {
  const { data: items, loading, refetch } = useCollection(collectionName, { sortField, sortDir: 'desc' });
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const openNew = () => {
    const initial = {};
    fields.forEach((f) => {
      initial[f.name] = f.type === 'checkbox' ? true : f.defaultValue ?? '';
    });
    setForm(initial);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (item) => {
    const prepared = { ...item };
    fields.forEach((f) => {
      if (f.type === 'tags' && Array.isArray(item[f.name])) {
        prepared[f.name] = item[f.name].join(', ');
      }
    });
    setForm(prepared);
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      fields.forEach((f) => {
        if (f.type === 'tags' && typeof payload[f.name] === 'string') {
          payload[f.name] = payload[f.name].split(',').map((s) => s.trim()).filter(Boolean);
        }
        if (f.type === 'number') {
          payload[f.name] = Number(payload[f.name]) || 0;
        }
      });
      if (collectionName === 'blogs' && !payload.slug && payload.title) {
        payload.slug = slugify(payload.title);
      }

      if (editingId) {
        await updateDocById(collectionName, editingId, payload);
      } else {
        await createDoc(collectionName, payload);
      }
      setShowForm(false);
      refetch();
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteDocById(collectionName, deleteTarget.id);
      await refetch();
      showToast('Item deleted');
      setDeleteTarget(null);
    } catch (err) {
      showToast(err.message || 'Delete failed', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{title}</h1>
        <button className="admin-btn admin-btn-primary" onClick={openNew}>
          <Plus size={16} /> Add New
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{editingId ? 'Edit Item' : 'Create New Item'}</h2>
          {fields.map((f) => (
            <div key={f.name}>
              {f.type === 'checkbox' ? (
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                  <input
                    type="checkbox"
                    checked={!!form[f.name]}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.checked })}
                  />
                  {f.label}
                </label>
              ) : f.type === 'textarea' ? (
                <>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem', fontWeight: 500 }}>{f.label}</label>
                  <textarea
                    rows={f.rows || 3}
                    className="admin-textarea"
                    value={form[f.name] || ''}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                    required={f.required}
                  />
                </>
              ) : (
                <>
                  <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.3rem', fontWeight: 500 }}>{f.label}</label>
                  <input
                    type={f.type === 'number' ? 'number' : 'text'}
                    className="admin-input"
                    value={form[f.name] ?? ''}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                    required={f.required}
                  />
                </>
              )}
            </div>
          ))}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button type="button" className="admin-btn" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="admin-card">
        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <p style={{ color: '#64748b' }}>No items yet. Click "Add New" to create one.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                {columns.map((c) => <th key={c.key}>{c.label}</th>)}
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  {columns.map((c) => (
                    <td key={c.key}>
                      {typeof item[c.key] === 'boolean' ? (item[c.key] ? 'Yes' : 'No') : String(item[c.key] ?? '—')}
                    </td>
                  ))}
                  <td style={{ textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                    <button className="admin-btn" onClick={() => openEdit(item)}><Pencil size={14} /></button>
                    <button className="admin-btn admin-btn-danger" onClick={() => setDeleteTarget(item)}><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete ${title.replace(/s$/, '')}?`}
        message={`Are you sure you want to delete "${deleteTarget?.title || deleteTarget?.name || 'this item'}"? This action cannot be undone.`}
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {toast && (
        <div className={`admin-toast ${toast.type}`} role="status">
          {toast.message}
        </div>
      )}
    </div>
  );
}
