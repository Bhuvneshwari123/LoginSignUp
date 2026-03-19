import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import "../css/CommonFooter.css";
export default function CommonFooter() {
  return (
    <div className="footerContainer">
      {/* Social Icons */}
      <div className="socialIcons">
        <FaFacebook />
        <FaTwitter />
        <FaInstagram />
        <FaLinkedin />
      </div>
    </div>
  );
}
