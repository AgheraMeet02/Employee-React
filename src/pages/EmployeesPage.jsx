import React, { useState } from 'react';
import EmployeeList from '../components/EmployeeList';
// import EmployeeForm from '../components/AssignmentForm';

export default function EmployeesPage() {
  const [selected, setSelected] = useState(null);
  const refresh = () => setSelected(null);

  return (
    <div>
      {/* <EmployeeForm selected={selected} onSaved={refresh} /> */}
      <EmployeeList onEdit={setSelected} onDelete={refresh} />
    </div>
  );
}
