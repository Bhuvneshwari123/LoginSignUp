import "../css/login.css";
import Button from "../Component/Button";
import { useNavigate } from "react-router-dom";
import CommonFooter from "../Component/CommonFooter";

export default function ResetSuccessful() {
  const navigate = useNavigate();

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
              <h2 className="heading">
                Password reset
                <br /> successfully
              </h2>
              <p className="SendEmail">
                Your password has been updated. you can now login with <br />{" "}
                your new credentials
              </p>
            </div>

            {/* ✅ Button INSIDE form */}
            <Button title="GO To Login" onClick={() => navigate("/")} />

            <p className="footerText">
              Don’t receive email?{" "}
              <span onClick={() => navigate("/forget")}>Resend again</span>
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
