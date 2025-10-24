import React from "react";
import logo from "../images/ShilpoKotha-removebg-preview.png";
import login from "../images/login_craft.jpg";
import SignUp from "./SignUp";
import { Link } from "react-router-dom";

const CraftMarketLogin = () => {
  const togglePassword = () => {
    const passwordInput = document.getElementById("password");
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
    } else {
      passwordInput.type = "password";
    }
  };

  return (
    <div>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        body {
          background: #e9dfd3;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }

        .container {
          display: flex;
          background: #f9f7f4;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0px 4px 20px rgba(0,0,0,0.1);
          width: 900px;
          max-width: 95%;
        }

        /* Left placeholder section */
        .image-section {
          flex: 1;
          background: #ddd;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-section img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Right form section */
        .form-section {
          flex: 1;
          padding: 60px 80px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
        }

        .logo {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          margin-bottom: 30px;
          font-size: 24px;
          font-weight: bold;
          color: #8d4a25;
          width: 100%;
        }

        .logo img {
          width: 300px;
          margin-right: 10px;
        }

        .input-group {
          position: relative;
          margin-bottom: 20px;
          width: 100%;
        }

        .input-group input {
          width: 100%;
          padding: 12px 40px 12px 40px;
          border-radius: 25px;
          border: 1px solid #c9b8a8;
          outline: none;
          font-size: 14px;
        }

        .input-group i {
          position: absolute;
          top: 50%;
          left: 15px;
          transform: translateY(-50%);
          color: #8d4a25;
        }

        .input-group .toggle-password {
          position: absolute;
          top: 50%;
          right: 15px;
          transform: translateY(-50%);
          cursor: pointer;
          color: #8d4a25;
        }

        .login-btn {
          background: #8d4a25;
          color: white;
          border: none;
          padding: 12px;
          border-radius: 25px;
          cursor: pointer;
          font-size: 16px;
          margin-bottom: 15px;
          width: 100%;
        }

        .links {
          text-align: left;
          font-size: 14px;
          width: 100%;
        }

        .links a {
          text-decoration: none;
          color: #8d4a25;
          margin: 0 5px;
        }
      `}</style>

      <div className="container">
        {/* Left placeholder for photo */}
        <div className="image-section">
          <img src={login} alt="Craft Items" />
        </div>

        {/* Right form */}
        <div className="form-section">
          <div className="logo">
            <img src={logo} alt="Logo" />
          </div>
          
          <div className="input-group">
            <i>📧</i>
            <input type="text" placeholder="Username" />
          </div>

          <div className="input-group">
            <i>🔒</i>
            <input type="password" id="password" placeholder="Password" />
            <span className="toggle-password" onClick={togglePassword}>
              👁
            </span>
          </div>

          <button className="login-btn">Log In</button>

          <div className="links">
            <a href="#">Forgot Password?</a>
            <br />
            <br />
            <span>Don’t have an account?</span> <Link to="/SignUp">Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CraftMarketLogin;