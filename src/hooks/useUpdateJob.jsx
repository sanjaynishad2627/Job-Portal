// // hooks/useUpdateJob.js

// import axios from "axios";
// import { JOB_API_END_POINT } from "@/components/utils/constantapi";
// import { toast } from "sonner";
// import { useNavigate } from "react-router-dom";


// const useUpdateJob = () => {
//     const navigate = useNavigate()

//   const updateJob = async (id, data) => {
//     try {
//       const res = await axios.put(
//         `${JOB_API_END_POINT}/update/${id}`,
//         data,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//           withCredentials: true,
//         }
//       );

//       if (res.data.success) {
//         toast.success(res.data.message);
//         navigate("/admin/jobs");
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message);
//     }
//   };

//   return { updateJob };
// };

// export default useUpdateJob;