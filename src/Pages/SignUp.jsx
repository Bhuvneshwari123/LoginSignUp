import "../css/login.css";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import Button from "../Component/Button";
import CommonFooter from "../Component/CommonFooter";

export default function SignUp() {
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

    // Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.length < 3) {
      newErrors.fullName = "Minimum 3 characters required";
    }

    // Company Name
    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }

    // Email
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (
      !formData.email.includes("@") ||
      !formData.email.endsWith(".com")
    ) {
      newErrors.email = "Please enter a valid work email";
    }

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
  const handleSignUp = () => {
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert("Signup Success");
    }
  };

  return (
    <>
      <div className="LoginContainer">
        {/* header */}
        <div>
          <h2>Header</h2>
        </div>

        {/* Form */}
        <div className="LoginForm">
          <div className="form">
            {/* Logo + Heading */}
            <div className="topSection">
              <div className="logo"></div>
              <h2 className="heading">Create an account</h2>
            </div>

            {/* Google Button */}
            <button className="googleBtn">
              <span>Create account with Google</span>
              <img src="../../src/assets/images/google.png" alt="google" />
            </button>

            {/* OR Divider */}
            <div className="divider">
              <hr />
              <span>Or</span>
              <hr />
            </div>

            {/* Full Name */}
            <div className="formGroup">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                className={errors.fullName ? "errorInput" : ""}
              />
              {errors.fullName && (
                <div className="errorText">
                  <span className="errorDot"></span>
                  {errors.fullName}
                </div>
              )}
            </div>

            {/* Company Name */}
            <div className="formGroup">
              <label>Company Name</label>
              <input
                type="text"
                name="companyName"
                placeholder="Enter your Company name"
                value={formData.companyName}
                onChange={handleChange}
                className={errors.companyName ? "errorInput" : ""}
              />
              {errors.companyName && (
                <div className="errorText">
                  <span className="errorDot"></span>
                  {errors.companyName}
                </div>
              )}
            </div>

            {/* Email */}
            <div className="formGroup">
              <label>Work Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your work email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? "errorInput" : ""}
              />
              {errors.email && (
                <div className="errorText">
                  <span className="errorDot"></span>
                  {errors.email}
                </div>
              )}
            </div>

            {/* Password */}
            <div className="formGroup">
              <label>Password</label>
              <div className="inputWrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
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
              <label>Confirm Password</label>
              <div className="inputWrapper">
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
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
            <Button title="Create an Account" onClick={handleSignUp} />

            {/* Footer */}
            <p className="footerText">
              Already have an account?{" "}
              <span onClick={() => navigate("/")}>Login</span>
            </p>
          </div>
          {/* footer */}
          <CommonFooter />
        </div>
      </div>
    </>
  );
}
