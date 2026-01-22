import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../App'
import HeroSection from '../../components/HeroSection'
import TicketList from '../../components/TicketList'

function CustomerDashboard() {
  const { tickets, currentUser } = useContext(AppContext)
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const customerTickets = tickets.filter(
    t => t.customerEmail === currentUser.customer.email
  )

  const stats = [
    { value: customerTickets.length, label: 'Total Tickets' },
    { value: customerTickets.filter(t => t.status === 'Open').length, label: 'Open' },
    { value: customerTickets.filter(t => t.status === 'In Progress').length, label: 'In Progress' },
    { value: customerTickets.filter(t => t.status === 'Resolved').length, label: 'Resolved' },
  ]

  const dashboardStyles = {
    container: {
      opacity: isVisible ? 1 : 0,
      transition: 'opacity 0.5s ease-out',
    },
    actionBar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      padding: '20px 30px',
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      animation: 'fadeIn 0.5s ease-out 0.2s forwards',
      opacity: 0,
    },
    actionText: {
      fontSize: '16px',
      color: '#666',
    },
    actionTextHighlight: {
      color: '#FF6B35',
      fontWeight: '700',
    },
    newTicketBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
      color: 'white',
      border: 'none',
      padding: '16px 32px',
      borderRadius: '50px',
      fontSize: '16px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 8px 25px rgba(255, 107, 53, 0.35)',
    },
    infoCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '20px',
      marginBottom: '40px',
      animation: 'fadeIn 0.5s ease-out 0.3s forwards',
      opacity: 0,
    },
    infoCard: {
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      border: '1px solid #F5F5F5',
      transition: 'all 0.3s ease',
    },
    infoCardIcon: {
      width: '50px',
      height: '50px',
      background: '#FFF5F0',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      marginBottom: '16px',
    },
    infoCardTitle: {
      fontSize: '16px',
      fontWeight: '700',
      color: '#2D2D2D',
      marginBottom: '8px',
    },
    infoCardText: {
      fontSize: '14px',
      color: '#888',
      lineHeight: '1.6',
    }
  }

  const infoCardsData = [
    {
      icon: '⚡',
      title: 'AI-Powered Support',
      text: 'Get instant AI suggestions for quick resolution of your queries.'
    },
    {
      icon: '📊',
      title: 'Track Progress',
      text: 'Monitor the status of all your tickets in real-time.'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      text: 'Communicate directly with our support agents through chat.'
    }
  ]

  return (
    <div style={dashboardStyles.container}>
      <HeroSection 
        userName={currentUser.customer.name.split(' ')[0]}
        portalType="customer"
        stats={stats}
      />
      
      <div style={dashboardStyles.actionBar}>
        <div>
          <span style={dashboardStyles.actionText}>
            Need help? Create a new ticket and our 
            <span style={dashboardStyles.actionTextHighlight}> AI-powered </span>
            support will assist you!
          </span>
        </div>
        <button
          style={dashboardStyles.newTicketBtn}
          onClick={() => navigate('/customer/new-ticket')}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px) scale(1.02)'
            e.target.style.boxShadow = '0 12px 35px rgba(255, 107, 53, 0.45)'
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)'
            e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.35)'
          }}
        >
          <span>➕</span>
          Create New Ticket
        </button>
      </div>
      
      <div style={dashboardStyles.infoCards}>
        {infoCardsData.map((card, index) => (
          <div
            key={index}
            style={dashboardStyles.infoCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)'
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 107, 53, 0.12)'
              e.currentTarget.style.borderColor = '#FFE0D0'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)'
              e.currentTarget.style.borderColor = '#F5F5F5'
            }}
          >
            <div style={dashboardStyles.infoCardIcon}>{card.icon}</div>
            <h3 style={dashboardStyles.infoCardTitle}>{card.title}</h3>
            <p style={dashboardStyles.infoCardText}>{card.text}</p>
          </div>
        ))}
      </div>
      
      <TicketList 
        tickets={customerTickets}
        portalType="customer"
        title="Your Support Tickets"
        showFilters={true}
      />
    </div>
  )
}

export default CustomerDashboard