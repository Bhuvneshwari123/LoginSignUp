import "./App.css";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import ForgetPassword from "./Pages/ForgetPassword";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SendEmail from "./Pages/SendEmail";
import ResetPassword from "./Pages/Reset Password";
import ResetSuccessful from "./Pages/ResetSuccessful";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/SignUp" element={<SignUp />} />
          <Route path="/forget" element={<ForgetPassword />} />
          <Route path="/SendEmail" element={<SendEmail />} />
          <Route path="/ResetPassword" element={<ResetPassword />} />
          <Route path="/ResetSuccessful" element={<ResetSuccessful />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
