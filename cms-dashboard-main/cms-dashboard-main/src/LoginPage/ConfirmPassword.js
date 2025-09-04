import React from 'react'
import { useEffect, useState } from 'react';
import './login.css';
import { useNavigate, useParams } from 'react-router-dom';
import { FaLock, FaArrowLeft } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import Loading from '../Component/ExtraPages/Loading.js'


const ConfirmPass = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const { resetPassword } = useAuth();
    const [newPass, setNewPass] = useState({
        newPassword: "",
        confirmpassword: "",
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        if (newPass.newPassword !== newPass.confirmpassword) {
            toast.error("Passwords do not match");
            return;
        }
        const userPass = { newPassword: newPass.newPassword };
        try {
            const response = await resetPassword(token, userPass);
            if (response.status === 200) {
                toast.success(response.message);
                setNewPass({ newPassword: "", confirmpassword: "" });
                navigate("/login");
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Reset failed");
        }
        setLoading(false);
    };


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewPass((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return (
        <div className="forgot-bg">
            <div className={`forgot-center-card ${loading ? 'blurred' : ''}`} >
                {loading && <Loading />}
                <div className="forgot-lock-icon"><FaLock /></div>
                <h2 className="forgot-title">Create New Password?</h2>
                <form className="forgot-form" onSubmit={handleSubmit}>
                    <label>Create New Password</label>
                    <input
                        type="password"
                        name='newPassword'
                        placeholder="Enter your Password"
                        className="forgot-input"
                        value={newPass.newPassword}
                        onChange={handleInputChange}
                    />
                    <label>Confirm New Password</label>
                    <input
                        type="password"
                        name='confirmpassword'
                        placeholder="Enter your Password"
                        className="forgot-input"
                        value={newPass.confirmpassword}
                        onChange={handleInputChange}
                    />
                    <button type="submit" className="forgot-btn" >Confirm</button>
                </form>
            </div>
        </div>
    );
}

export default ConfirmPass;