import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const { verifyOtp } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    otp: "",
    usage: "REGISTER"
  });

  const submit = async (e) => {
    e.preventDefault();
    await verifyOtp(data);
    navigate("/diary");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Email"
        onChange={(e) => setData({...data,email:e.target.value})}/>
      <input placeholder="OTP"
        onChange={(e) => setData({...data,otp:e.target.value})}/>
      <button>Verify</button>
    </form>
  );
}
