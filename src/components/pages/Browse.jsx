import React, { useEffect } from 'react'
import Navbar from '../shared/Navbar'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { setSearchedQuery } from '@/redux/jobSlice'
import { motion, AnimatePresence } from "framer-motion";
import Footer from '../shared/Footer'

// const randomJobs = [1,2,3]

const Browse = () => {
  useGetAllJobs()
  const{allJobs} = useSelector(store=>store.job)
    const dispatch = useDispatch()
    useEffect(()=>{
   return()=>{
    dispatch(setSearchedQuery(""))
   }
    },[])
  return (
    <div className='max-w-7xl mx-auto '>
        <Navbar />
        <div>
            <h1 className='font-bold text-xl my-10'>Search Result({allJobs?.length}) </h1>
           <div className='grid grid-cols-3  gap-4'>
             <AnimatePresence>
                  {allJobs?.map((job) => (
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
           </div>
        </div>
        <Footer />
    </div>
  )
}

export default Browse