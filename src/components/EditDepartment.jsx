import React, { useState, useEffect } from 'react';
import api from '../api/api';
import './EditDepartment.css';

export default function EditDepartment({ department, onClose, onSaved }) {
  const [form, setForm] = useState({ id: '', name: '', description: '' });

  useEffect(() => {
    if (department) {
      setForm({
        id: department.id,
        name: department.name,
        description: department.description || ''
      });
    }
  }, [department]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.description) {
      alert('Both Name and Description are required.');
      return;
    }
    try {
      await api.put(`/Departments/${form.id}`, form);
      onSaved && onSaved();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating department.');
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Edit Department</h3>
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Department Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />
          <div className="modal-actions">
            <button type="submit" className="btn-save">Save</button>
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
