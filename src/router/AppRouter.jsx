import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import BaseLayout from '../layouts/BaseLayout'
import CustomerDashboard from '../pages/customer/CustomerDashboard'
import NewTicket from '../pages/customer/NewTicket'
import CustomerChat from '../pages/customer/CustomerChat'
import AgentDashboard from '../pages/agent/AgentDashboard'
import AgentChat from '../pages/agent/AgentChat'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/customer" replace />} />
      
      <Route path="/customer" element={<BaseLayout portalType="customer" />}>
        <Route index element={<CustomerDashboard />} />
        <Route path="new-ticket" element={<NewTicket />} />
        <Route path="chat/:ticketId" element={<CustomerChat />} />
      </Route>
      
      <Route path="/agent" element={<BaseLayout portalType="agent" />}>
        <Route index element={<AgentDashboard />} />
        <Route path="chat/:ticketId" element={<AgentChat />} />
      </Route>

      <Route path="*" element={<Navigate to="/customer" replace />} />
    </Routes>
  )
}

export default AppRouter