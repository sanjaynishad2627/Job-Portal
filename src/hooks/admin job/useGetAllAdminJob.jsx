import { JOB_API_END_POINT } from '@/components/utils/constantapi'
import { setAllAdminJob } from '@/redux/jobSlice'
import  { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import axios from 'axios'

const useGetAllAdminJob = () => {
    const dispatch = useDispatch()
   
  useEffect(()=>{
    const fetchAllAdminJobs =async()=>{
        try {
            const res = await axios.get(`${JOB_API_END_POINT}/getAdminJobs`,{
                withCredentials:true
                
            })
            if (res.data.success) {
                dispatch(setAllAdminJob(res.data.jobs))
            }
            console.log(res.data.jobs)
            
        } catch (error) {
            console.log(error)
        }
    }
    fetchAllAdminJobs()
  },[])
}

export default useGetAllAdminJob