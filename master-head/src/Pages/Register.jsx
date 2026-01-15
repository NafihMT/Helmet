import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import '../Css/Register.css';
import axios from "axios";

import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function Register() {
    const [formData, setFormData] = useState({
        f_name: "",
        email: "",
        usr_name: "",
        password: "",
        repeat_password: "",
        type: 'user',
        status: 'Active'

    })

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/Login')
    }
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const navigate = useNavigate();
    // File: src/Pages/Register.jsx
    async function handleSubmit(e) {
        e.preventDefault();
        if (!formData.f_name || !formData.email || !formData.usr_name || !formData.password || !formData.repeat_password) {
            toast.error("Please fill out all fields.");
            return;
        }

        try {
            const payload = {
                fullName: formData.f_name,
                email: formData.email,
                username: formData.usr_name,
                password: formData.password
            };

            await axios.post("http://localhost:5298/api/Register", payload);
            toast.success("Registration successful! Please log in.");
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data?.message || "Registration failed");
        }
    }




    return (
        <div>
            <div className="main-register-container">
                <div className="register-box">
                    <div className="input-box">
                        <h1>Register</h1>
                        <form action="" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder='Full Name'
                                name='f_name'
                                value={formData.f_name}
                                onChange={handleChange} />
                            <br />
                            <input
                                type="email"
                                placeholder='Email'
                                name='email'
                                value={formData.email}
                                onChange={handleChange} />
                            <br />
                            <input
                                type="text"
                                placeholder='Username'
                                name='usr_name'
                                value={formData.usr_name}
                                onChange={handleChange} />
                            <br />
                            <input
                                type="password"
                                placeholder='Password'
                                name='password'
                                value={formData.password}
                                onChange={handleChange} />
                            <input
                                type="password"
                                placeholder='Repeat Password'
                                name='repeat_password'
                                value={formData.repeat_password}
                                onChange={handleChange} />
                            <button
                                className="register-btn"
                                type='submit' >Register</button>
                            <br />
                            <a className='login-link' onClick={handleLogin}>Already have an account? </a>


                        </form>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Register
