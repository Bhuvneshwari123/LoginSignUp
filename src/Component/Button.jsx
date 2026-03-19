import React from "react";
import "../css/Button.css";

const Button = ({ title, onClick, type = "button", fullWidth = true }) => {
  return (
    <button
      type={type}
      className={`gradient-btn ${fullWidth ? "full-width" : ""}`}
      onClick={onClick}
    >
      <span className="btn-text">
        {title}
        <span className="arrow">→</span>
      </span>
    </button>
  );
};

export default Button;
