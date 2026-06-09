import Navbar from "@/components/shared/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JOB_API_END_POINT } from "@/components/utils/constantapi";
import axios from "axios";

import React, { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import {useNavigate} from 'react-router-dom'
import { Loader2 } from "lucide-react";


const PostJob = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirement: "",
    location: "",
    jobType: "",
    experience: "",
    position: "",
    salary:"",
    companyId: "",
  });

  const { companies } = useSelector((store) => store.company);
  const[loading,setLoading] = useState(false)
  const changeEventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const navigate = useNavigate()
   const selectChangeHandler=(value)=>{
      const selectedCompany = companies.find((company)=>company.name.toLowerCase()===value)
      setInput({
        ...input,
        companyId:selectedCompany._id
      })
   }

   const submitHandler =async(e)=>{
       e.preventDefault()
       try {
        setLoading(true)
        const res = await axios.post(`${JOB_API_END_POINT}/post`,input,{
          headers:{
           "Content-Type":'application/json'
          },
          withCredentials:true
        })
        if (res.data.success) {
           toast.success(res.data.message)
           navigate('/admin/jobs');
        }
       } catch (error) {
        toast.error(error.response.data.message)
       }finally{
        setLoading(false)
       }
   }
  return (
    <div>
      <Navbar />
      <div className="flex item-center justify-center w-screen my-5">
        <form onSubmit={submitHandler} className="p-8 max-w-4xl border-gray-200 shadow-lg rounded-md">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label>Title</Label>
              <Input
                type="text"
                name="title"
                value={input.title}
                onChange={changeEventHandler}
                className="focues-visible:ring-ofset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Input
                type="text"
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                className="focues-visible:ring-ofset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Requirement</Label>
              <Input
                type="text"
                name="requirement"
                value={input.requirement}
                onChange={changeEventHandler}
                className="focues-visible:ring-ofset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Salary</Label>
              <Input
                type="text"
                name="salary"
                value={input.salary}
                onChange={changeEventHandler}
                className="focues-visible:ring-ofset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Loaction</Label>
              <Input
                type="text"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                className="focues-visible:ring-ofset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>JobType</Label>
              <Input
                type="text"
                name="jobType"
                value={input.jobType}
                onChange={changeEventHandler}
                className="focues-visible:ring-ofset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Experience Level</Label>
              <Input
                type="text"
                name="experience"
                value={input.experience}
                onChange={changeEventHandler}
                className="focues-visible:ring-ofset-0 focus-visible:ring-0 my-1"
              />
            </div>
            <div>
              <Label>Number of Position</Label>
              <Input
                type="number"
                name="position"
                value={input.position}
                onChange={changeEventHandler}
                className="focues-visible:ring-ofset-0 focus-visible:ring-0 my-1"
              />
            </div>
            {companies?.length > 0 && (
              <Select onValueChange={selectChangeHandler}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select Compnay" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {
                    companies.map((company) => {
                      return (
                      <SelectItem value={company?.name?.toLowerCase()}>{company.name}</SelectItem>
                      )
                    })
                    }
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          </div>

        
           {loading ? (
            <Button className="w-full my-4">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please Wait
            </Button>
          ) : (
            <Button type="submit" className="w-full my-4">
              Post new Job
            </Button>
          )}
          {companies.length === 0 && (
            <p className="text-xs text-red-600 font-bold text-center my-3">
              *Please register a company first,before posting a job
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default PostJob;
