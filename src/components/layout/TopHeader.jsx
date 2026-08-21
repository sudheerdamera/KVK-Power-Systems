import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function TopHeader() {
  return (
    <div className="top-header">
      <div className="top-left">
        <span><FaPhoneAlt /> +91 9949595222</span>
        <span><FaEnvelope /> kvkpower.hyd@gmail.com</span>
      </div>

      <div className="top-right">
        <span><FaMapMarkerAlt /> Hyderabad, Telangana</span>
      </div>
    </div>
  );
}

export default TopHeader;