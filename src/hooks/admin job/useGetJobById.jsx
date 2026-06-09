// import axios from "axios";
// import { useEffect } from "react";
// import { useDispatch } from "react-redux";
// import { setSingleJob } from "@/redux/jobSlice";

// const useGetJobById = (id) => {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     const fetchJob = async () => {
//       try {
//         const res = await axios.get(`/api/job/get/${id}`, {
//           withCredentials: true,
//         });

//         if (res.data.success) {
//           dispatch(setSingleJob(res.data.job));
//         }
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     if (id) fetchJob();
//   }, [id]);
// };

// export default useGetJobById;