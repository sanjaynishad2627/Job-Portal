import React, { useEffect,useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useNavigate, useParams } from "react-router-dom";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "../utils/constantapi";
import axios from "axios";
import { setSingleJobs } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import {toast} from 'sonner'
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
const JobDescription = () => {

     const params = useParams()
     const jobId = params.id;
     const {singleJobs} = useSelector(store=>store.job)
     const{user} = useSelector(store=>store.auth)
    const dispatch = useDispatch()
  
        const isIntialApplied = singleJobs?.applications?.some((app)=>app.applicant?._id ===user?._id)
          const[isApplied,setIsApplied] = useState(isIntialApplied)


//appliied job
const appliedJobHndler=async()=>{
  try {
    const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`,{
      withCredentials:true
    })
    console.log(res.data)
    if (res.data.success) {
      setIsApplied(true)   //upadte the localState
      const upDateSingleJOb = {...singleJobs, applications:[...singleJobs.applications,{applicant:user?._id}]}
      dispatch(setSingleJobs(upDateSingleJOb))  //helps us to real time ui update
       toast.success(res.data.message)
    }
  } catch (error) {
    console.log(error)
    toast.error(error.response.data.message)
  }
}

      useEffect(()=>{
    const fetchSingleJobs =async()=>{
        try {
            const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`,{
                withCredentials:true
            })
           
            if (res.data.success) {
                dispatch(setSingleJobs(res.data.job))
                setIsApplied(res.data.job.applications.some(application=>application.applicant===user?._id))  //ensure the sate is sync data
             }
            
        } catch (error) {
            console.log(error)
        }
    }
    fetchSingleJobs()
  },[jobId,dispatch,user?._id])

  const navigate = useNavigate()
  return (
    <>
    <div className="max-w-7xl mx-auto my-10">
         <Button className='mb-12' onClick={()=>navigate('/jobs')} >Back to Job</Button>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold rext-xl">{singleJobs?.title}</h1>
          <div className="flex item-center gap-2 mt-4">
            <Badge className="text-blue-700 font-bold" variant="ghost">
             {singleJobs?.position} position
            </Badge>
            <Badge className="text-[#F83002] font-bold" variant="ghost">
              {singleJobs?.jobType} 
            </Badge>
            <Badge className="text-[#7209b7] font-bold" variant="ghost">
              {singleJobs?.salary} LPA
            </Badge>
          </div>
        </div>
        <Button onClick={isApplied ? null :appliedJobHndler}   disabled={isApplied} 
        className={`rounded-lg ${isApplied ? 'bg-gray-600 cursor-not-allowed':'bg-[#7209b7] hover-bg-[#5f32ad]'}`}>
        {isApplied ? 'Already Applied' : "Apply Now"}
        </Button>
      </div>
      <h1 className="border-b-2 border-b-gray-300 font-medium py-4">Job Description</h1>
      <div className="my-4">
        <h1 className="font-bold my-1">Role:<span className="pl-4 font-normal text-grap-800">{singleJobs?.title}</span></h1>
         <h1 className="font-bold my-1">Loaction:<span className="pl-4 font-normal text-grap-800">{singleJobs?.location}</span></h1>
          <h1 className="font-bold my-1">Description:<span className="pl-4 font-normal text-grap-800">{singleJobs?.description}</span></h1>
           <h1 className="font-bold my-1">Experience:<span className="pl-4 font-normal text-grap-800">{singleJobs?.experienceLevel} year</span></h1>
            <h1 className="font-bold my-1">Salary:<span className="pl-4 font-normal text-grap-800">{singleJobs?.salary}LPA</span></h1>
             <h1 className="font-bold my-1">Total Applicants:<span className="pl-4 font-normal text-grap-800">{singleJobs?.applications?.length}</span></h1>
              <h1 className="font-bold my-1">Posted date:<span className="pl-4 font-normal text-grap-800">{singleJobs?.createdAt.split("T")[0]}</span></h1>
      </div>
      <Footer />
    </div>
    </>
  );
};

export default JobDescription;
