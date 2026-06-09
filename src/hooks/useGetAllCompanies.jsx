import { COMPANY_API_END_POINT } from '@/components/utils/constantapi'
import {setCompanies} from '../redux/CompanySlice'
import  { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import axios from 'axios'


// const useGetAllCompanies = () => {
//     const dispatch = useDispatch()
//   useEffect(()=>{
//     const fetchAllCompany =async()=>{
//         try {
//             const res = await axios.get(`${COMPANY_API_END_POINT}/get`,{
//                 withCredentials:true
//             })
//             if (res.data.success) {
//                 dispatch(setCompanies(res.data.companies))
//             }
//         } catch (error) {
//             console.log(error)
//         }
//     }
//     fetchAllCompany()
//   },[])
// }

// export default useGetAllCompanies

import { useSelector } from "react-redux";

const useGetAllCompanies = () => {
    const dispatch = useDispatch()
    const { companies } = useSelector(state => state.company)

    useEffect(()=>{
        if (companies.length > 0) return; // 🔥 important fix

        const fetchAllCompany = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_END_POINT}/get`, {
                    withCredentials: true
                })
                if (res.data.success) {
                    dispatch(setCompanies(res.data.companies))
                }
            } catch (error) {
                console.log(error)
            }
        }
        fetchAllCompany()
    },[])
}

export default useGetAllCompanies