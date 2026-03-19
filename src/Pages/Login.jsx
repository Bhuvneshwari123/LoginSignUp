import "../css/login.css";
import Button from "../Component/Button";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import CommonFooter from "../Component/CommonFooter";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email.includes("@") || !email.endsWith(".com")) {
      setError("Please enter a valid work email");
    } else {
      setError("");
      alert("Login success");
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
              <h2 className="heading">Welcome Back</h2>
            </div>

            {/* Google Button */}
            <button className="googleBtn">
              <span>Login account with Google</span>
              <img src="../../src/assets/images/google.png" alt="google" />
            </button>

            {/* OR Divider */}
            <div className="divider">
              <hr />
              <span>Or</span>
              <hr />
            </div>

            {/* Form */}
            <div className="formGroup">
              <label>Work Email</label>
              <input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={error ? "errorInput" : ""}
              />
              {/* Error message */}
              {error && (
                <div className="errorText">
                  <span className="errorDot"></span>
                  {error}
                </div>
              )}
            </div>

            <div className="formGroup">
              <label>Password</label>
              <div className="inputWrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                />
                <span
                  className="eyeIcon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              <p className="forgot" onClick={() => navigate("/forget")}>
                Forgot Password?
              </p>
            </div>

            {/* Button */}
            <Button title="Login" onClick={handleLogin} />
            {/* Footer */}
            <p className="footerText">
              Already have an account?{" "}
              <span onClick={() => navigate("/SignUp")}>Create account</span>
            </p>
          </div>
          <CommonFooter />
        </div>
      </div>
    </>
  );
}
