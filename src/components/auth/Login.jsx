import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import {useState} from 'react'
import { USER_API_END_POINT } from "../utils/constantapi";
import { toast } from "sonner";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setLoading,setUser } from "../../redux/authSlice";
import { Loader2 } from "lucide-react";


const Login = () => {
  
  const [formdata, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });
const {loading,user} = useSelector(store=>store.auth);
 const navigate = useNavigate()
 const dispatch = useDispatch()
  const handleChange = (e) => {
    setFormData({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  };

  async function handleSubmit(e) {
    e.preventDefault();
  try {
    dispatch(setLoading(true))
      const res = await axios.post(`${USER_API_END_POINT}/login`,formdata,
        {
          headers:{
           "Content-Type":'application/json'
          },
          withCredentials:true
        }
      )
      if (res.data.success) {
           dispatch(setUser(res.data.data))
           navigate('/')
           toast.success(res.data.message)
      }
  } catch (error) {
    console.log(error)
     toast.error(error?.response?.data?.message)  
  } finally{
    dispatch(setLoading(false))
  }
    setFormData({
    email: "",
    password: "",
    role: "",
  });
  }
  useEffect(()=>{
     if(user){
  navigate('/')
     }
  },[])
  return (
    // jitne bhi  css ho rhi hai input label radio  button sb ke liye shadnui use ho rha hai
    <div>
      <Navbar />
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form
        onSubmit={handleSubmit}
          className="w-full max-w-md border border-gray-300 rounded-md p-6 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Login</h1>
          <div className="my-3 flex name='email flex-col gap-y-2 ">
            <Label>E-mail</Label>
            <Input
              type="email"
              onChange={handleChange}
              placeholder="sanjay@gmail.com"
              name="email"
              value={formdata.email}
            ></Input>
          </div>
          <div className="my-5 flex flex-col gap-y-2 ">
            <Label>Password</Label>
            <Input
              type="password"
              name="password"
              onChange={handleChange}
              placeholder="password"
              value={formdata.password}
            ></Input>
          </div>
          <div className="flex items-center  justify-between">
            <RadioGroup className="flex items-center gap-4 my-5">
              <div className="flex items-center  gap-3">
                <Input
                  type="radio"
                  id='r1'
                  name="role"
                  value="student"
                  checked={formdata.role === "student"}
                  onChange={handleChange}
                  className="cursor-pointer"
                ></Input>
                <Label htmlFor="r1">Student</Label>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="radio"
                  id='r2'
                  name="role"
                  checked={formdata.role === "recruiter"}
                  onChange={handleChange}
                  value="recruiter"
                  className="cursor-pointer"
                ></Input>
                <Label htmlFor="r2">Recruiter</Label>
              </div>
            </RadioGroup>
          </div>
          {
          loading ? <Button className='w-full my-4'><Loader2 className="mr-2 h-4 w-4 animate-spin" />Please Wait</Button>: <Button type="submit" className="w-full my-4">
            Login
          </Button>
          }
          <span className="text-sm">
            Don't have an account?{" "}
            <Link className="text-blue-600" to="/signup">
              Signup
            </Link>
          </span>
           <br />
           <Link className="text-blue-500 text-sm" to='/forget/password'>
           forget password
           </Link>
        </form>
        
      </div>
    </div>
  );
};

export default Login;

//htmlFor ka matlab hota hai label kis input se linked hai. React me <label> ke andar for ki jagah htmlFor
//  use hota hai, aur iski value us input ke id ke equal hoti hai.
