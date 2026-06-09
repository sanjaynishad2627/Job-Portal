import axios from 'axios'
import React, { useEffect ,useState} from 'react'
import { USER_API_END_POINT } from '../utils/constantapi'
import Job from "./Job";
import { toast } from 'sonner'
import { motion, AnimatePresence } from "framer-motion";
import Footer from '../shared/Footer';
import Navbar from '../shared/Navbar';

const SavedJobs = () => {

    const[savedJobs,setSavedJobs] =useState([])

    useEffect(()=>{
    const fetchSavedJobs = async()=>{
        try {
            const res = await axios.get(`${USER_API_END_POINT}/saved-jobs`,{
                withCredentials:true
            })

            if(res.data.success){
                setSavedJobs(res.data.savedJobs)
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response.data)
        }
    }
    fetchSavedJobs()
    },[])
  return (
   <>  <Navbar />
    <div className="max-w-7xl mx-auto mt-10">
      

         <h1 className="text-2xl font-bold mb-5">
            Saved Jobs
         </h1>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

            {
               savedJobs.length === 0 ? (
                  <p>No Saved Jobs</p>
               ) : (
                <AnimatePresence>
                  {savedJobs?.map((job) => (
                    <motion.div
                      // animation ke liye hai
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
               )

                
            }

         </div>
    <Footer className="fixed bottom-0 left-0 w-full bg-gray-800 text-white text-center p-4" />
      </div>
      </>
  )
}

export default SavedJobs