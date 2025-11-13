import React, { useEffect, useState } from 'react';
import api from '../api/api';
import AddDepartment from './AddDepartment';
import EditDepartment from './EditDepartment';
import './DepartmentList.css';

export default function DepartmentList() {
    const [departments, setDepartments] = useState([]);
    const [showAdd, setShowAdd] = useState(false);
    const [editDept, setEditDept] = useState(null);

    useEffect(() => {
        fetchDepartments();
    }, []);

    async function fetchDepartments() {
        try {
            const res = await api.get('/Departments');
            setDepartments(res.data);
        } catch (err) {
            console.error('Error fetching departments:', err);
        }
    }

    async function handleDelete(id) {
        if (window.confirm('Are you sure you want to delete this department?')) {
            try {
                await api.delete(`/Departments/${id}`);
                fetchDepartments();
            } catch (err) {
                alert(err.response?.data?.message || 'Cannot delete department — it may have linked employees.');
            }
        }
    }

    return (
        <div className="department-list">
            <div className="department-header">
                <h3>Department Management</h3>
                <button className="btn-add" onClick={() => setShowAdd(true)}>Add Department</button>
            </div>

            <table className="department-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Department Name</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {departments.length > 0 ? (
                        departments.map((d, index) => (
                            <tr key={d.id}>
                                <td>{index + 1}</td> {/* Serial number */}
                                <td>{d.name}</td>
                                <td>{d.description}</td>
                                <td>
                                    <button className="btn-edit" onClick={() => setEditDept(d)}>Edit</button>
                                    <button className="btn-delete" onClick={() => handleDelete(d.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="no-data">No departments found</td>
                        </tr>
                    )}
                </tbody>

            </table>

            {/* Add Department Modal */}
            {showAdd && (
                <AddDepartment
                    onClose={() => setShowAdd(false)}
                    onSaved={() => { fetchDepartments(); setShowAdd(false); }}
                />
            )}

            {/* Edit Department Modal */}
            {editDept && (
                <EditDepartment
                    department={editDept}
                    onClose={() => setEditDept(null)}
                    onSaved={() => { fetchDepartments(); setEditDept(null); }}
                />
            )}
        </div>
    );
}
