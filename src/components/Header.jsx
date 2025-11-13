import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // 👈 Import CSS

export default function Header() {
  return (
    <header className="main-header">
      <div className="header-container">
        <h1 className="logo">Employee<span>Manager</span></h1>
        
        <nav className="nav-links">
          <Link to="/employees" className="nav-item">Employees</Link>
          <Link to="/departments" className="nav-item">Departments</Link>
          {/* <Link to="/assignments" className="nav-item">Assignments</Link> */}
        </nav>
      </div>
    </header>
  );
}
