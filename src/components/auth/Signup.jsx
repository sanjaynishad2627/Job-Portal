import React from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constantapi";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
const Signup = () => {
  const [input, setInput] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "",
    phoneNumber: "",
    file: null,
  });
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const changefilehandler = (e) => {
    setInput({
      ...input,
      file: e.target.files?.[0],
    });
  };

  async function handleSubmit(e) {
    e.preventDefault();
    

     if (!input.fullName || !input.email || !input.password || !input.role || !input.phoneNumber) {
    toast.error("All fields are required");
    return;
  }

 
  if (!/^\d{10}$/.test(input.phoneNumber)) {
    toast.error("Phone number must be 10 digits");
    return;
  }

    const formData = new FormData();
    formData.append("fullName", input.fullName);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);

    if (input.file) {
      formData.append("profilePhoto", input.file);
    }
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      if (res?.data?.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      dispatch(setLoading(false));
    }

    setInput({
      fullName: "",
      email: "",
      password: "",
      role: "",
      phoneNumber: "",
      file: "",
    });
  }
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, []);

  return (
    // jitne bhi  css ho rhi hai input label radio  button sb ke liye shadnui use ho rha hai
    <div>
      <Navbar />
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md border border-gray-300 rounded-md p-6 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Sign Up</h1>
          <div className="my-2 flex flex-col gap-y-2 ">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              type="text"
              value={input.fullName}
              onChange={handleChange}
              name="fullName"
              placeholder="sanjay"
            ></Input>
          </div>
         <div className="my-3 flex flex-col gap-y-2">
            <Label>E-mail</Label>
            <Input
              type="email"
              onChange={handleChange}
              placeholder="sanjay@gmail.com"
              name="email"
              value={input.email}
            ></Input>
          </div>
          <div className="my-4 flex flex-col gap-y-2 ">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              type="text"
              id="phone"
              name="phoneNumber"
              value={input.phoneNumber}
              placeholder="Enter 10 digit number"
              maxLength={10}
              onChange={(e) => {
               
                const value = e.target.value.replace(/\D/g, "");
                setInput({
                  ...input,
                  phoneNumber: value,
                });
              }}
            ></Input>
          </div>
          <div className="my-5 flex flex-col gap-y-2 ">
            <Label>Password</Label>
            <Input
              type="password"
              name="password"
              value={input.password}
              onChange={handleChange}
              placeholder="password"
            ></Input>
          </div>

          <div className="flex items-center  justify-between">
            <RadioGroup className="flex items-center gap-4 my-5">
              <div className="flex items-center  gap-3">
                <Input
                  type="radio"
                  id="r1"
                  name="role"
                  value="student"
                  checked={input.role === "student"}
                  onChange={handleChange}
                  className="cursor-pointer"
                ></Input>
                <Label htmlFor="r1">Student</Label>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="radio"
                  id="r2"
                  name="role"
                  checked={input.role === "recruiter"}
                  onChange={handleChange}
                  value="recruiter"
                  className="cursor-pointer"
                ></Input>
                <Label htmlFor="r2">Recruiter</Label>
              </div>
            </RadioGroup>
            <div className="flex items-center gap-2">
              <Label>Profile Photo</Label>
              <Input
                type="file"
                name="profilePhoto"
                accept="image/*"
                onChange={changefilehandler}
              />
            </div>
          </div>
          {loading ? (
            <Button className="w-full my-4">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please Wait
            </Button>
          ) : (
            <Button type="submit" className="w-full my-4">
              Sign Up
            </Button>
          )}
          <span className="text-sm">
            Already have an account?
            <Link className="text-blue-600" to="/login">
              Lognin
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default Signup;

//htmlFor ka matlab hota hai label kis input se linked hai. React me <label> ke andar for ki jagah htmlFor
//  use hota hai, aur iski value us input ke id ke equal hoti hai.
