import React, { useState, useEffect } from 'react';
import EmployeeService from '../services/EmployeeService';
import { Edit2, Trash2, Mail, User, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = () => {
        EmployeeService.getEmployees().then((res) => {
            setEmployees(res.data);
            setLoading(false);
        }).catch(err => {
            console.error("Error fetching employees:", err);
            setLoading(false);
        });
    };

    const deleteEmployee = (id) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            EmployeeService.deleteEmployee(id).then(res => {
                setEmployees(employees.filter(employee => employee.id !== id));
            });
        }
    };

    const editEmployee = (id) => {
        navigate(`/edit-employee/${id}`);
    };

    return (
        <div className="container">
            <header className="page-header">
                <h1>Employee Directory</h1>
                <p>Manage your team members and their information.</p>
            </header>

            <div className="table-responsive">
                {loading ? (
                    <div className="loader">Loading members...</div>
                ) : (
                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email Address</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode='popLayout'>
                                {employees.map((employee) => (
                                    <motion.tr
                                        key={employee.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        layout
                                    >
                                        <td>
                                            <div className="user-info">
                                                <div className="user-avatar">
                                                    <User size={20} />
                                                </div>
                                                <div className="user-details">
                                                    <span className="user-name">{employee.firstName} {employee.lastName}</span>
                                                    <span className="user-id">ID: #{employee.id}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="email-info">
                                                <Mail size={16} className="text-muted" />
                                                <span>{employee.email}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    onClick={() => editEmployee(employee.id)}
                                                    className="btn-icon btn-edit"
                                                    title="Edit Employee"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => deleteEmployee(employee.id)}
                                                    className="btn-icon btn-delete"
                                                    title="Delete Employee"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                            {employees.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="3" className="empty-state">
                                        <div className="empty-content">
                                            <Users size={48} />
                                            <h3>No employees found</h3>
                                            <p>Start by adding a new member to your directory.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default EmployeeList;
