import React, { useState, useEffect } from 'react';
import './login.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-toastify';
import { Validation } from '../Component/Validations/Validation';

function Login() {
  const { loading, CaptchaGenerate, getLogin } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    captcha: '',
  });
  const [captchaSVG, setCaptchaSVG] = useState('');
  const [captchaId, setCaptchaId] = useState('');
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();
  const { EmailValidation, validatePassword } = Validation();

  const fetchCaptcha = async () => {
    try {
      const captchaDetails = await CaptchaGenerate();
      setCaptchaSVG(captchaDetails?.data?.text);
      setCaptchaId(captchaDetails?.data?.captchaId);
    } catch (err) {
      console.error('Failed to load captcha:', err);
    }
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullFormData = {
      ...formData,
      captchaId,
    };
    const data = await getLogin(fullFormData);
    if (data.status === 200) {
      toast.success(data.message);
      navigate("/");
    } else {
      fetchCaptcha();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="login-bg">
      <div className="login-left-bg">
        <div className="login-logo-row">
          <span className="login-logo">LOGO</span>
          <span className="login-system-name">CMS</span>
        </div>
      </div>

      <div className="login-center-card">
        <form onSubmit={handleSubmit} className="login-form">
          <h2 className="login-title">Login to CMS</h2>

          {/* Email */}
          <div className="login-field-group">
            <label>Email</label>
            <div className="login-email-row">
              <input
                type="text"
                placeholder="Your email name"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="login-input"
                onKeyUp={EmailValidation}
              />
            </div>
            <span id="email"></span>
          </div>

          {/* Password */}
          <div className="login-field-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Your password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="login-input"
              onKeyUp={validatePassword}
            />
          </div>
            <span id="password"></span>

          {/* Captcha */}
          <div className="login-field-group">
            <label>Captcha</label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '10px',
              }}
            >
              {/* Captcha SVG */}
              <div
                style={{
                  width: '150px',
                  height: '40px',
                  border: '1px solid #ccc',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#f0f0f0',
                }}
              >
                <div >
                  {captchaSVG ? (
                    <div
                      className="w-full h-full"
                      dangerouslySetInnerHTML={{ __html: captchaSVG }}
                    />
                  ) : (
                    <div className="text-xs text-gray-500">Loading...</div>
                  )}
                </div>
              </div>

              {/* Refresh Button */}
              <button
                type="button"
                onClick={fetchCaptcha}
                style={{
                  padding: '4px 10px',
                  fontSize: '18px',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                  background: '#f5f7fa',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                aria-label="Refresh Captcha"
              >
                &#x21bb;
              </button>
            </div>

            {/* Captcha Input */}
            <input
              type="text"
              placeholder="Enter captcha"
              name="captcha"
              value={formData.captcha}
              onChange={handleInputChange}
              className="login-input"
            />
          </div>

          {/* Options */}
          <div className="login-options-row">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
              />
              Remember me
            </label>
            <span className="forgot-link" onClick={() => navigate('/forgot-password')}>
              Forgot Password?
            </span>
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
