import React, { useEffect, useState } from 'react';
import './login.css';
import { useNavigate } from 'react-router-dom';
import { FaLock, FaArrowLeft } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import Loading from '../Component/ExtraPages/Loading.js'
import { Validation } from '../Component/Validations/Validation.js';

function ForgotPassword() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({ email: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { forgotPassword } = useAuth();
  const [loading, setLoading] = useState(false);
  const { EmailValidation } = Validation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const allData = { ...userData };
      const response = await forgotPassword(allData);
      if (response.status === 200) {
        toast.success(response.message);
        setIsSubmitted(true);
        setUserData({ email: "" });
        navigate("/login");
      }
      else {
        toast.warn(response.message)
      }
    }
    catch (error) {
      toast.error(error.data);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <div className="forgot-bg">
      <div className="form-wrapper">
        <div className={`forgot-center-card ${loading ? 'blurred' : ''}`}>
          {loading && <Loading />}
          <div className="forgot-lock-icon"><FaLock /></div>
          <h2 className="forgot-title">Forgot your password?</h2>
          <div className="forgot-subtitle">Enter your email to reset it!</div>
          <form className="forgot-form" onSubmit={handleSubmit}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={userData.email}
              onChange={handleInputChange}
              className="forgot-input"
              onKeyUp={EmailValidation}
            />
            <span id="email"></span>
            <button
              type="submit"
              className={`forgot-btn ${isSubmitted ? 'submitted-btn' : ''}`}
              disabled={isSubmitted || loading}
            >
              {loading ? "Processing..." : isSubmitted ? "Submitted" : "Confirm"}
            </button>
          </form>
          <button
            type="button"
            className="forgot-back"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft className="forgot-back-arrow" /> Return back to login page
          </button>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword; 