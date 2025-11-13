import React, { useEffect, useState } from 'react';
import api from '../api/api';
import './EmployeeList.css';
import AddEmployee from './AddEmployee';
import EditEmployee from './EditEmployee';

export default function EmployeeList({ onEdit, onDelete }) {
    const [employees, setEmployees] = useState([]);
    const [showAdd, setShowAdd] = useState(false);
    const [editEmp, setEditEmp] = useState(null);

    useEffect(() => {
        fetchEmployees();
    }, []);

    async function fetchEmployees() {
        try {
            const res = await api.get('/Employees');
            setEmployees(res.data);
        } catch (err) {
            console.error('Error fetching employees:', err);
        }
    }

    async function handleDelete(id) {
        if (window.confirm('Delete this employee?')) {
            try {
                await api.delete(`/Employees/${id}`);
                fetchEmployees();
                onDelete && onDelete();
            } catch (err) {
                alert(err.response?.data?.message || 'Delete failed');
            }
        }
    }

    return (
        <div className="employee-table-container">
            <div className="employee-table-header">
                <h3>Employee List</h3>
                <button className="btn-add" onClick={() => setShowAdd(true)}>Add Employee</button>
            </div>

            <table className="employee-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Date of Birth</th>
                        <th>Department</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((e, index) => (
                        <tr key={e.id}>
                            <td>{index + 1}</td>
                            <td>{e.firstName} {e.lastName}</td>
                            <td>{e.email}</td>
                            <td>{e.phone}</td>
                            <td>{new Date(e.dateOfBirth).toLocaleDateString()}</td>
                            <td>{e.departmentName || 'N/A'}</td>
                            <td>
                                <button className="btn-edit" onClick={() => setEditEmp(e)}>Edit</button>
                                <button className="btn-delete" onClick={() => handleDelete(e.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                    {employees.length === 0 && (
                        <tr>
                            <td colSpan="7" className="no-data">No employees found</td>
                        </tr>
                    )}
                </tbody>

            </table>
            {showAdd && <AddEmployee onClose={() => setShowAdd(false)} onSaved={fetchEmployees} />}
            {editEmp && (
                <EditEmployee
                    employee={editEmp}
                    onClose={() => setEditEmp(null)}
                    onSaved={() => { fetchEmployees(); setEditEmp(null); }}
                />
            )}

        </div>
    );
}
