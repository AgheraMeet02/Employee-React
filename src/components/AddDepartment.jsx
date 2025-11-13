import React, { useState } from 'react';
import api from '../api/api';
import './AddDepartment.css';

export default function AddDepartment({ onClose, onSaved }) {
  const [form, setForm] = useState({ name: '', description: '' });
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    // Validation: both fields must not be empty
    if (!form.name.trim() || !form.description.trim()) {
      setError('Both Name and Description are required.');
      return;
    }

    try {
      await api.post('/departments', form);
      onSaved && onSaved();
      setForm({ name: '', description: '' }); // clear form
      onClose && onClose(); // close modal
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving department.');
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Add Department</h3>
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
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
