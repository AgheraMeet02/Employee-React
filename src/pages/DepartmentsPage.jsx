import React, { useState } from 'react';
import DepartmentList from '../components/DepartmentList';
import api from '../api/api';

export default function DepartmentsPage() {
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    if (selected?.id) {
      await api.put(`/departments/${selected.id}`, form);
    } else {
      await api.post('/departments', form);
    }
    setSelected(null);
    setForm({ name: '', description: '' });
  }

  function handleEdit(d) {
    setSelected(d);
    setForm({ name: d.name, description: d.description });
  }

  return (
    <div>
      {/* <h2>Department Management</h2> */}
      {/* <form onSubmit={handleSubmit} className="p-3">
        <h3>{selected ? 'Edit' : 'Add'} Department</h3>
        <input
          name="name"
          placeholder="Department Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">Save</button>
        {selected && <button onClick={() => setSelected(null)}>Cancel</button>}
      </form> */}

      <DepartmentList onEdit={handleEdit} onDelete={() => setSelected(null)} />
    </div>
  );
}
