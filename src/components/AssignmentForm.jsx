import React, { useState, useEffect } from 'react';
import api from '../api/api';
import './AssignmentForm.css';

export default function AssignmentForm() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [employeeId, setEmployeeId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch employees & departments on load
  useEffect(() => {
    async function fetchData() {
      try {
        const [empRes, depRes] = await Promise.all([
          api.get('/employees'),
          api.get('/departments'),
        ]);
        setEmployees(empRes.data);
        setDepartments(depRes.data);
      } catch (err) {
        setError('Failed to fetch data. Please check your backend.');
      }
    }
    fetchData();
  }, []);

  // Assign employee
  async function handleAssign(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!employeeId || !departmentId) {
      setError('Please select both employee and department.');
      return;
    }

    try {
      // Check if employee already assigned
      const resp = await api.get(`/assignments/by-employee/${employeeId}`);
      const active = resp.data.find((a) => a.endDate === null);
      if (active) {
        setError('Employee already has an active assignment.');
        return;
      }

      await api.post('/assignments', {
        employeeId: parseInt(employeeId),
        departmentId: parseInt(departmentId),
        startDate: new Date().toISOString(),
      });

      setEmployeeId('');
      setDepartmentId('');
      setSuccess('✅ Assignment created successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating assignment.');
    }
  }

  return (
    <div className="flex justify-center items-center py-8">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg border border-gray-100 transition-all hover:shadow-2xl">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          🧩 Assign Employee to Department
        </h2>

        <form onSubmit={handleAssign} className="assignment-form">
          {/* Employee Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Employee
            </label>
            <select
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">-- Choose Employee --</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.firstName} {e.lastName}
                </option>
              ))}
            </select>
          </div>

          {/* Department Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Department
            </label>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
            >
              <option value="">-- Choose Department --</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-transform transform hover:-translate-y-1 shadow-lg"
          >
            Assign Employee
          </button>
        </form>

        {/* Messages */}
        {error && (
          <div className="mt-4 p-3 text-red-700 bg-red-100 rounded-lg text-sm text-center border border-red-200">
            ⚠️ {error}
          </div>
        )}
        {success && (
          <div className="mt-4 p-3 text-green-700 bg-green-100 rounded-lg text-sm text-center border border-green-200">
            {success}
          </div>
        )}
      </div>
    </div>
  );
}
