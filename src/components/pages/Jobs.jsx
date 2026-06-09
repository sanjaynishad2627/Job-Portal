// import React, { useEffect, useState } from "react";
// import Navbar from "../shared/Navbar";
// import FilterCard from "./FilterCard";
// import Job from "./Job";
// import { useSelector } from "react-redux";
// import { motion, AnimatePresence } from "framer-motion";
// import Footer from "../shared/Footer";
// import { Button } from "../ui/button";
// import { useNavigate } from "react-router-dom";

// // const jobArray = [1, 2, 3, 4, 6, 7, 8];
// const Jobs = () => {
//   const { allJobs, searchedQuery } = useSelector((store) => store.job);

//   // ye fn job filter karne ke liye banaya hai multipl
//   const [filteredJobs, setFilterJobs] = useState(allJobs);
//   useEffect(() => {
//     if (searchedQuery) {
//       const filteredJobs = allJobs.filter((job) => {
//         return (
//           job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//           job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
//           job.location.toLowerCase().includes(searchedQuery.toLowerCase())
//         );
//       });
//       setFilterJobs(filteredJobs);
//     } else {
//       setFilterJobs(allJobs);
//     }
//   }, [allJobs, searchedQuery]);
//   const navigate = useNavigate()
//   return (
//     <div>
//       <Navbar />
      
//       {/* filter page */}
//       {/* Job Crad */}
//       <div className="max-w-7xl mx-auto my-15">
        
//         <div className="flex gap-5">
         
//           <div className="w-20%">
//             <FilterCard />
//           </div>
//           {filteredJobs.length === 0 ? (
//             <span>Job not found</span>
//           ) : (
//             <div className="flex-1 h-[80vh] overflow-y-auto pb-5">
//                <Button onClick={()=>navigate('/')} className='mb-5'>Back to</Button>
//               <div className="grid grid-cols-3 gap-4">
//                 <AnimatePresence>
//                   {filteredJobs?.map((job) => (
//                     <motion.div
//                       // animation ke liye hai
//                       layout
//                       initial={{ opacity: 0, x: 100 }}
//                       animate={{ opacity: 1, x: 0 }}
//                       exit={{ opacity: 0, x: -100 }}
//                       transition={{ duration: 0.3 }}
//                       key={job?._id}
//                     >
//                       <Job job={job} />
//                     </motion.div>
//                   ))}
//                 </AnimatePresence>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default Jobs;


import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "../shared/Footer";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

const Jobs = () => {
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const [filteredJobs, setFilterJobs] = useState(allJobs);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchedQuery) {
      const filtered = allJobs.filter((job) => {
        // 1. Agar user ne SALARY filter par click kiya hai (Yani query mein "LPA" hai)
        if (searchedQuery.includes("LPA")) {
          // "5-9 LPA" mein se hum 5 aur 9 alag karenge
          const [minSalary, maxSalary] = searchedQuery
            .replace("LPA", "")
            .trim()
            .split("-")
            .map(Number);

          // Job ki salary ko number mein badla (Maan lo agar string "7" ho toh woh number 7 ban jaye)
          const jobSalary = Number(job.salary);

          // Check karo kya job ki salary range ke andar hai
          return jobSalary >= minSalary && jobSalary <= maxSalary;
        }

        // 2. Agar normal text search hai (Location, Title, Description)
        return (
          job.title?.toLowerCase().includes(searchedQuery.toLowerCase()) ||
          job.description?.toLowerCase().includes(searchedQuery.toLowerCase()) ||
          job.location?.toLowerCase().includes(searchedQuery.toLowerCase())
        );
      });
      setFilterJobs(filtered);
    } else {
      setFilterJobs(allJobs);
    }
  }, [allJobs, searchedQuery]);

  return (
    <div>
      <Navbar />
      
      <div className="max-w-7xl mx-auto my-15">
        <div className="flex gap-5">
          {/* Filter Section */}
          <div className="w-[20%]">
            <FilterCard />
          </div>
          
          {/* Jobs List Section */}
          {filteredJobs.length === 0 ? (
            <span className="font-bold text-gray-500 m-5">Job not found</span>
          ) : (
            <div className="flex-1 h-[80vh] overflow-y-auto pb-5">
              <Button onClick={() => navigate('/')} className='mb-5'>Back to Home</Button>
              <div className="grid grid-cols-3 gap-4">
                <AnimatePresence>
                  {filteredJobs?.map((job) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.3 }}
                      key={job?._id}
                    >
                      <Job job={job} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Jobs;