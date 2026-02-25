import React from 'react';
import { Users, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    <Users className="nav-icon" />
                    <span>EMS Pro</span>
                </Link>
                <div className="nav-links">
                    <Link to="/" className="nav-link">Dashboard</Link>
                    <Link to="/add-employee" className="nav-button">
                        <PlusCircle size={18} />
                        Add Employee
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
