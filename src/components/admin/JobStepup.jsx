// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import axios from "axios";
// import useGetJobById from "@/hooks/admin job/useGetJobById";
// import { JOB_API_END_POINT } from "../utils/constantapi";


// const JobSetup = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   useGetJobById()

//   const { singleJob } = useSelector((store) => store.job);

//   const [input, setInput] = useState({
//     title: "",
//     description: "",
//     salary: "",
//     location: "",
//     jobType: "",
//   });

//   useEffect(() => {
//     if (singleJob) {
//       setInput({
//         title: singleJob.title || "",
//         description: singleJob.description || "",
//         salary: singleJob.salary || "",
//         location: singleJob.location || "",
//         jobType: singleJob.jobType || "",
//       });
//     }
//   }, [singleJob]);

//   const changeHandler = (e) => {
//     setInput({ ...input, [e.target.name]: e.target.value });
//   };

//   const submitHandler = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.put(`${JOB_API_END_POINT}/update/${id}`, input, {
//         withCredentials: true,
//       });

//       if (res.data.success) {
//         navigate("/admin/jobs");
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <form onSubmit={submitHandler} className="max-w-xl mx-auto">
//       <input name="title" value={input.title} onChange={changeHandler} />
//       <input name="description" value={input.description} onChange={changeHandler} />
//       <input name="salary" value={input.salary} onChange={changeHandler} />
//       <input name="location" value={input.location} onChange={changeHandler} />
//       <input name="jobType" value={input.jobType} onChange={changeHandler} />

//       <button type="submit">Update Job</button>
//     </form>
//   );
// };

// export default JobSetup;