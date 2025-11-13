import React, { useState } from 'react';
import api from '../api/api';
import './AddEmployee.css';

export default function AddEmployee({ onClose, onSaved }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    departmentId: ''
  });

  const [departments, setDepartments] = useState([]);

  React.useEffect(() => {
    // Fetch departments for dropdown
    api.get('/departments').then(res => setDepartments(res.data));
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api.post('/employees', form);
      alert('Employee added successfully!');
      onSaved && onSaved(); 
      onClose();
    } catch (err) {
      alert(err.response?.data || 'Error adding employee.');
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Add New Employee</h3>
        <form onSubmit={handleSubmit}>
          <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required />
          <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required />
          <input name="email" placeholder="Email" type="email" value={form.email} onChange={handleChange} required />
          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
          <input name="dateOfBirth" placeholder="Date of Birth" type="date" value={form.dateOfBirth} onChange={handleChange} required />
          <select name="departmentId" value={form.departmentId} onChange={handleChange} required>
            <option value="">Select Department</option>
            {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>

          <div className="modal-buttons">
            <button type="submit" className="btn-save">Add</button>
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
