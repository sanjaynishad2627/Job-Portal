import { COMPANY_API_END_POINT } from '@/components/utils/constantapi'
import {setSingleCompany} from '../redux/CompanySlice'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import axios from 'axios'


const useGetCompanyByid = (id) => {
    const dispatch = useDispatch()
  useEffect(()=>{
    const fetchSingleCompany =async()=>{
        try {
            const res = await axios.get(`${COMPANY_API_END_POINT}/get/${id}`,{
                withCredentials:true
            })
            if (res.data.success) {
                dispatch(setSingleCompany(res.data.company))
            }
        } catch (error) {
            console.log(error)
        }
    }
    fetchSingleCompany()
  },[id,dispatch])
}

export default useGetCompanyByid