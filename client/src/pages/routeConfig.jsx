import { Route, Routes } from 'react-router-dom'
import React from 'react'
import Login from './login'
import Layout from '../components/Layout'

import EmployeeDashboard from './employee/EmployeeDashboard'
import EmployeeLeaves from './employee/EmployeeLeaves'
import ApplyLeave from './employee/ApplyLeave'

import AdminDashboard from './admin/AdminDashboard'
import AdminLeaves from './admin/AdminLeaves'

function routeConfig() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
    
      <Route path='/employee/dashboard' element={<Layout><EmployeeDashboard/></Layout>}/>
      <Route path='/employee/leaves' element={<Layout><EmployeeLeaves/></Layout>}/>
      <Route path='/employee/apply-leave' element={<Layout><ApplyLeave/></Layout>}/>
      
      <Route path='/admin/dashboard' element={<Layout><AdminDashboard/></Layout>}/>
      <Route path='/admin/leaves' element={<Layout><AdminLeaves/></Layout>}/>
    </Routes>
  )
}

export default routeConfig