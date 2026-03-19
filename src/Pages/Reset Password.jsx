import "../css/login.css";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import Button from "../Component/Button";
import CommonFooter from "../Component/CommonFooter";

export default function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation function
  const validate = () => {
    let newErrors = {};

    // Password
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password =
        "Password must contain uppercase, number & special character";
    }

    // Confirm Password
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  // Submit
  const handleResetPassword = () => {
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert("Signup Success");
      navigate("/ResetSuccessful");
    }
  };
  return (
    <>
      <div className="LoginContainer">
        {/* header */}
        <div>
          <h2>Header</h2>
        </div>
        {/* Login Form */}

        <div className="LoginForm">
          <div className="form">
            {/* Logo + Heading */}
            <div className="topSection">
              <div className="logo"></div>
              <h2 className="heading">Reset password</h2>
              <p
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 500,
                  fontSize: "18px",
                  lineHeight: "26px",
                  color: "#686677",
                  textAlign: "center",
                }}
              >
                Enter your new password below <br />
              </p>
            </div>

            {/* Form */}
            {/* Password */}
            <div className="formGroup">
              <label>New Password</label>
              <div className="inputWrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create your password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? "errorInput" : ""}
                />
                <span
                  className="eyeIcon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              {errors.password && (
                <div className="errorText">
                  <span className="errorDot"></span>
                  {errors.password}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="formGroup">
              <label>Confirm New Password</label>
              <div className="inputWrapper">
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Enter Your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={errors.confirmPassword ? "errorInput" : ""}
                />
                <span
                  className="eyeIcon"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {errors.confirmPassword && (
                <div className="errorText">
                  <span className="errorDot"></span>
                  {errors.confirmPassword}
                </div>
              )}
            </div>
            {/* Button */}
            <Button title="Reset Password" onClick={handleResetPassword} />
            {/* Footer */}
            <p className="footerText">
              Already have an account?{" "}
              <span onClick={() => navigate("/SignUp")}>Create account</span>
            </p>
            <p
              onClick={() => navigate("/")}
              style={{
                cursor: "pointer",
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                fontWeight: "500",
                lineHeight: "20px",
                color: "#64748B",
                textAlign: "center",
                marginTop: "12px",
              }}
            >
              ← Return to Login
            </p>
          </div>
          <CommonFooter />
        </div>
      </div>
    </>
  );
}
