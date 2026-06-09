import {createSlice} from '@reduxjs/toolkit'


const jobSlice = createSlice({
    name:"job",
    initialState:{
        allJobs:[],
        allAdminJobs:[],
        singleJobs:null,
        searchJobByText:"",
        allAppliedJobs:[],
        searchedQuery:""
    },

    reducers:{
        //action
        setAllJobs:(state,action)=>{
            state.allJobs = action.payload
        },
        setSingleJobs:(state,action)=>{
            state.singleJobs = action.payload
        },
        setAllAdminJob:(state,action)=>{
            state.allAdminJobs = action.payload
        },
        setsearchJobByText:(state,action)=>{
            state.searchJobByText=action.payload
        },
        setAllAppliedJobs:(state,action)=>{
            state.allAppliedJobs = action.payload
        },
        setSearchedQuery:(state,action)=>{
         state.searchedQuery = action.payload
        }
    }
})

export const {setAllJobs,setSingleJobs,setAllAdminJob,setsearchJobByText,setAllAppliedJobs,setSearchedQuery} = jobSlice.actions
export default jobSlice.reducer;