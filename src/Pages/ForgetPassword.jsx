import "../css/login.css";
import Button from "../Component/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonFooter from "../Component/CommonFooter";

export default function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email.includes("@") || !email.endsWith(".com")) {
      setError("Please enter a valid work email");
    } else {
      setError("");
      navigate("/SendEmail", { state: { email } });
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
              <h2 className="heading">Forgot password?</h2>
              <p className="subText">
                No worries, we'll send you reset instructions
              </p>
            </div>

            {/* Email */}
            <div className="formGroup">
              <label>Work Email</label>
              <input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={error ? "errorInput" : ""}
              />

              {error && (
                <div className="errorText">
                  <span className="errorDot"></span>
                  {error}
                </div>
              )}
            </div>

            {/* ✅ Button INSIDE form */}
            <Button title="Send Reset Link" onClick={handleLogin} />

            {/* ✅ Back to login */}
            <p
              className="footerText"
              onClick={() => navigate("/")}
              style={{ cursor: "pointer" }}
            >
              ← Return to Login
            </p>
            {/* Footer */}

            <CommonFooter />
          </div>
        </div>
      </div>
    </>
  );
}
