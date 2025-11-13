import React, { useState, useEffect } from 'react';
import api from '../api/api';
import './EditEmployee.css';

export default function EditEmployee({ employee, onClose, onSaved }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    departmentId: ''
  });

  const [departments, setDepartments] = useState([]);

  // Fetch all departments for the dropdown
  useEffect(() => {
    async function fetchDepartments() {
      try {
        const res = await api.get('/Departments');
        setDepartments(res.data);
      } catch (err) {
        console.error('Error fetching departments:', err);
      }
    }
    fetchDepartments();
  }, []);

  // Populate form with selected employee data
  useEffect(() => {
    if (employee) {
      setForm({
        firstName: employee.firstName || '',
        lastName: employee.lastName || '',
        email: employee.email || '',
        phone: employee.phone || '',
        dateOfBirth: employee.dateOfBirth ? new Date(employee.dateOfBirth).toISOString().split('T')[0] : '',
        departmentId: employee.departmentId || ''
      });
    }
  }, [employee]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Validation
    if (!form.firstName || !form.lastName || !form.email || !form.departmentId) {
      alert('First Name, Last Name, Email, and Department are required.');
      return;
    }

    try {
      await api.put(`/employees/${employee.id}`, form);
      onSaved && onSaved();
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Edit Employee</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />
          <input
            type="date"
            name="dateOfBirth"
            placeholder="Date of Birth"
            value={form.dateOfBirth}
            onChange={handleChange}
          />
          {/* Department Dropdown */}
          <select
            name="departmentId"
            value={form.departmentId}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>

          <div className="modal-actions">
            <button type="submit" className="btn-save">Update</button>
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
