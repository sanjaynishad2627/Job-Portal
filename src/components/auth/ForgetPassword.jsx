import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from 'sonner'
import { ClipLoader } from "react-spinners";
import {Button} from '../ui/button'
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constantapi";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
// import api from "../api/api";

const ForgetPassword = () => {


  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [conPassword, setConPassword] = useState("");
  const [loading, setLoading] = useState(false);



  const sendOtp = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${USER_API_END_POINT}/sendotp`, { email });
      setStep(2);
      toast.success(response?.data?.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${USER_API_END_POINT}/verifyotp`, { email, otp });
      setStep(3);
      toast.success(response.data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    if (newPassword !== conPassword) {
      return toast.error("Password is not matched");
    }

    setLoading(true);
    try {
      const response = await axios.post(`${USER_API_END_POINT}/resetpassword`, {
        email,
        password:newPassword,
      });
      toast.success(response.data.message);
      navigate("/signin");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

 return (
  <div>
    <Navbar />
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md border border-gray-300 rounded-md p-6 my-10">

        {/* Step 1 */}
        {step === 1 && (
          <>
            <h1 className="font-bold text-xl mb-5">Recover Password</h1>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label>Email Address</label>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  type="email"
                  className="border p-2 rounded-md"
                  placeholder="name@company.com"
                />
              </div>

              <Button
                disabled={loading}
                className="w-full my-4"
                onClick={sendOtp}
               
              >
                {loading ? <ClipLoader size={20} color="white" /> : "Send OTP"}
              </Button>
            </form>
          </>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <>
            <h1 className="font-bold text-xl mb-5">Verify OTP</h1>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label>OTP</label>
                <input
                  onChange={(e) => setOtp(e.target.value)}
                  value={otp}
                  type="text"
                  className="border p-2 rounded-md"
                  placeholder="Enter OTP"
                />
              </div>

              <button
                disabled={loading}
                 className="w-full my-4"
                onClick={verifyOtp}
              >
                {loading ? <ClipLoader size={20} color="white" /> : "Verify OTP"}
              </button>
            </form>
          </>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <>
            <h1 className="font-bold text-xl mb-5">Reset Password</h1>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label>New Password</label>
                <input
                  onChange={(e) => setNewPassword(e.target.value)}
                  value={newPassword}
                  type="password"
                  className="border p-2 rounded-md"
                  placeholder="New password"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label>Confirm Password</label>
                <input
                  onChange={(e) => setConPassword(e.target.value)}
                  value={conPassword}
                  type="password"
                  className="border p-2 rounded-md"
                  placeholder="Confirm password"
                />
              </div>

              <button
                disabled={loading}
                 className="w-full my-4"
                onClick={resetPassword}
              >
                {loading ? <ClipLoader size={20} color="white" /> : "Reset Password"}
              </button>
            </form>
          </>
        )}

        {/* Back */}
        <div className="text-center mt-4">
          <button
            onClick={() => navigate("/login")}
            className="text-sm text-blue-600"
          >
            ← Back to Login
          </button>
        </div>

      </div>
    </div>
    <Footer />
  </div>
  
);
};

export default ForgetPassword;