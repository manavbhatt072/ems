import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../services/EmployeeService';
import { ArrowLeft, Save, X } from 'lucide-react';
import { motion } from 'framer-motion';

const EmployeeForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        firstName: '',
        lastName: '',
        email: ''
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (id) {
            EmployeeService.getEmployeeById(id).then((res) => {
                setEmployee(res.data);
            }).catch(err => {
                console.error("Error fetching employee details:", err);
                navigate('/');
            });
        }
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee({ ...employee, [name]: value });
        // Clear error when user types
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const validateForm = () => {
        let tempErrors = {};
        if (!employee.firstName.trim()) tempErrors.firstName = "First name is required";
        if (!employee.lastName.trim()) tempErrors.lastName = "Last name is required";
        if (!employee.email.trim()) {
            tempErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(employee.email)) {
            tempErrors.email = "Email is invalid";
        }
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const saveOrUpdateEmployee = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        if (id) {
            EmployeeService.updateEmployee(employee, id).then(() => {
                navigate('/');
            });
        } else {
            EmployeeService.createEmployee(employee).then(() => {
                navigate('/');
            });
        }
    };

    const cancel = () => {
        navigate('/');
    };

    return (
        <div className="container small-container">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="form-card"
            >
                <header className="form-header">
                    <button onClick={cancel} className="btn-back">
                        <ArrowLeft size={20} />
                    </button>
                    <h2>{id ? 'Update Employee' : 'Add New Employee'}</h2>
                </header>

                <form className="employee-form" onSubmit={saveOrUpdateEmployee}>
                    <div className="form-group">
                        <label>First Name</label>
                        <input
                            type="text"
                            placeholder="John"
                            name="firstName"
                            className={errors.firstName ? 'error' : ''}
                            value={employee.firstName}
                            onChange={handleChange}
                        />
                        {errors.firstName && <span className="error-text">{errors.firstName}</span>}
                    </div>

                    <div className="form-group">
                        <label>Last Name</label>
                        <input
                            type="text"
                            placeholder="Doe"
                            name="lastName"
                            className={errors.lastName ? 'error' : ''}
                            value={employee.lastName}
                            onChange={handleChange}
                        />
                        {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                    </div>

                    <div className="form-group">
                        <label>Email ID</label>
                        <input
                            type="email"
                            placeholder="john.doe@example.com"
                            name="email"
                            className={errors.email ? 'error' : ''}
                            value={employee.email}
                            onChange={handleChange}
                        />
                        {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn-secondary" onClick={cancel}>
                            <X size={18} />
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            <Save size={18} />
                            {id ? 'Update Changes' : 'Save Employee'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default EmployeeForm;
