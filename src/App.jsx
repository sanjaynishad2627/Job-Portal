import React from 'react'
import Navbar from './components/shared/Navbar'
import Signup from './components/auth/Signup'
import Login from './components/auth/Login'
import { RouterProvider ,createBrowserRouter} from 'react-router-dom'
import Home from './components/pages/Home'
import Jobs from './components/pages/Jobs'
import Browse from './components/pages/Browse'
import Profile from './components/edit/Profile'
import JobDescription from './components/detail/JobDescription'
import Companies from './components/admin/Companies'
import CompanyCreate from './components/admin/CompanyCreate'
import CompanySetup from './components/admin/CompanySetup'
import AdminJobs from './components/admin/AdminJobs'
import PostJob from './components/admin/PostJob'
import Applicants from './components/admin/Applicants'
import ProtectedRoute from './components/admin/ProtectedRoute'
import SavedJobs from './components/pages/SavedJobs'
import ForgetPassword from './components/auth/ForgetPassword'
import ProtectUserRoute from './components/pages/ProtectUserRoute'
// import JobSetup from './components/admin/JobStepup'
// import AdminEditJob from './components/admin/AdminEditJob'
const appRouter = createBrowserRouter([
  
  {
    path:'/',
    element: <Home />
  },
  {
    path:'/login',
    element:<Login />
  },
  {
    path:'/signup',
    element:<Signup />
  },
  {
    path:"/jobs",
    element:<ProtectUserRoute><Jobs /></ProtectUserRoute>
  },
  {
    path:'/description/:id',
    element:<ProtectUserRoute><JobDescription /></ProtectUserRoute>
  },
  {
    path:'/browse',
    element:<ProtectUserRoute><Browse /></ProtectUserRoute>
  },
  {
    path:'/profile',
    element:<ProtectUserRoute><Profile /></ProtectUserRoute>
  },
  {
    path:'/saved-jobs',
    element:<ProtectUserRoute><SavedJobs /></ProtectUserRoute>
  },

  {
    path:'/forget/password',
    element:<ForgetPassword />
  },

  /// admin ke liye.........................
   { 
    path:'/admin/companies',
    element:<ProtectedRoute><Companies /></ProtectedRoute>
  },
  {
    path:'/admin/companies/create',
    element:<ProtectedRoute><CompanyCreate /></ProtectedRoute>
  },
  {
    path:'/admin/companies/:id',
    element: <ProtectedRoute><CompanySetup /></ProtectedRoute>
  },

  //jobs uploaded by admin
  {
    path:'/admin/jobs',
    element: <ProtectedRoute><AdminJobs /></ProtectedRoute>
  },
  // create job by Admin
   {
    path:'/admin/jobs/create',
    element:<ProtectedRoute><PostJob /></ProtectedRoute>
  },
 
  {
    path:'/admin/jobs/:id/applicants',
    element:<ProtectedRoute><Applicants /></ProtectedRoute>
  },

  // {
  //   path:'/admin/jobs/:id',
  //   element:<JobSetup />
  // }
  

])
const App = () => {
  return (
    <div>
     <RouterProvider router={appRouter}/>
    </div>
  )
}

export default App