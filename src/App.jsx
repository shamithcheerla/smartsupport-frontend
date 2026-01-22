import React, { useState, createContext } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRouter from './router/AppRouter'

export const AppContext = createContext()

function App() {
  const [tickets, setTickets] = useState([
    {
      id: 'TKT-001',
      subject: 'Cannot access automation features after upgrade',
      description: 'I upgraded to the Pro plan yesterday but I\'m still locked out of automation features. This is really frustrating.',
      category: 'Billing',
      priority: 'High',
      sentiment: 'Angry',
      status: 'Open',
      createdAt: '2024-01-15T10:30:00',
      customerName: 'John Smith',
      customerEmail: 'john.smith@company.com',
      messages: [
        {
          id: 1,
          sender: 'customer',
          text: 'I upgraded to the Pro plan yesterday but I\'m still locked out of automation features. This is really frustrating.',
          timestamp: '2024-01-15T10:30:00'
        }
      ]
    },
    {
      id: 'TKT-002',
      subject: 'Dashboard not loading properly',
      description: 'The main dashboard keeps showing a blank screen. Tried refreshing multiple times.',
      category: 'Bug Report',
      priority: 'Medium',
      sentiment: 'Neutral',
      status: 'In Progress',
      createdAt: '2024-01-14T14:20:00',
      customerName: 'John Smith',
      customerEmail: 'john.smith@company.com',
      messages: [
        {
          id: 1,
          sender: 'customer',
          text: 'The main dashboard keeps showing a blank screen. Tried refreshing multiple times.',
          timestamp: '2024-01-14T14:20:00'
        },
        {
          id: 2,
          sender: 'agent',
          text: 'Thank you for reporting this issue. Our team is investigating the dashboard loading problem. Could you please try clearing your browser cache?',
          timestamp: '2024-01-14T15:00:00'
        }
      ]
    },
    {
      id: 'TKT-003',
      subject: 'How do I export leads to CSV?',
      description: 'I need to export my leads list to a CSV file for a presentation. Where can I find this option?',
      category: 'Feature Question',
      priority: 'Low',
      sentiment: 'Positive',
      status: 'Resolved',
      createdAt: '2024-01-13T09:15:00',
      customerName: 'John Smith',
      customerEmail: 'john.smith@company.com',
      messages: [
        {
          id: 1,
          sender: 'customer',
          text: 'I need to export my leads list to a CSV file for a presentation. Where can I find this option?',
          timestamp: '2024-01-13T09:15:00'
        },
        {
          id: 2,
          sender: 'agent',
          text: 'You can export leads by going to Leads > Select All > Click Export button in the top right > Choose CSV format. Let me know if you need further assistance!',
          timestamp: '2024-01-13T09:45:00'
        }
      ]
    }
  ])

  const [currentUser] = useState({
    customer: {
      name: 'John Smith',
      email: 'john.smith@company.com',
      avatar: 'JS',
      company: 'TechCorp Inc.'
    },
    agent: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@cloudcrm.com',
      avatar: 'SJ',
      role: 'Senior Support Agent'
    }
  })

  const addTicket = (newTicket) => {
    const ticket = {
      ...newTicket,
      id: `TKT-${String(tickets.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
      customerName: currentUser.customer.name,
      customerEmail: currentUser.customer.email,
      messages: [
        {
          id: 1,
          sender: 'customer',
          text: newTicket.description,
          timestamp: new Date().toISOString()
        }
      ]
    }
    setTickets(prev => [ticket, ...prev])
    return ticket
  }

  const addMessage = (ticketId, message) => {
    setTickets(prev => prev.map(ticket => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          messages: [...ticket.messages, {
            id: ticket.messages.length + 1,
            ...message,
            timestamp: new Date().toISOString()
          }]
        }
      }
      return ticket
    }))
  }

  const updateTicketStatus = (ticketId, status) => {
    setTickets(prev => prev.map(ticket => {
      if (ticket.id === ticketId) {
        return { ...ticket, status }
      }
      return ticket
    }))
  }

  return (
    <AppContext.Provider value={{ 
      tickets, 
      setTickets, 
      currentUser, 
      addTicket, 
      addMessage,
      updateTicketStatus 
    }}>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AppContext.Provider>
  )
}

export default App