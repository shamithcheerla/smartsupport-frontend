import React, { useContext, useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../../App'
import ChatWindow from '../../components/ChatWindow'

function CustomerChat() {
  const { ticketId } = useParams()
  const navigate = useNavigate()
  const { tickets, addMessage } = useContext(AppContext)
  const [isLoading, setIsLoading] = useState(true)

  const ticket = tickets.find(t => t.id === ticketId)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  if (!ticket) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '80px 20px',
        animation: 'fadeIn 0.5s ease-out',
      }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>🔍</div>
        <h2 style={{ fontSize: '24px', color: '#2D2D2D', marginBottom: '10px' }}>
          Ticket Not Found
        </h2>
        <p style={{ color: '#888', marginBottom: '30px' }}>
          The ticket you're looking for doesn't exist or has been removed.
        </p>
        <button
          onClick={() => navigate('/customer')}
          style={{
            background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
            color: 'white',
            border: 'none',
            padding: '14px 28px',
            borderRadius: '25px',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          Back to Dashboard
        </button>
      </div>
    )
  }

  const handleSendMessage = (text) => {
    addMessage(ticketId, {
      sender: 'customer',
      text: text,
    })

    setTimeout(() => {
      addMessage(ticketId, {
        sender: 'agent',
        text: 'Thank you for your message. Our support team is reviewing your request and will respond shortly. We appreciate your patience.',
        isAI: true,
      })
    }, 2000)
  }

  const chatPageStyles = {
    container: {
      animation: 'fadeIn 0.5s ease-out',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '24px',
    },
    backBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: 'white',
      border: '2px solid #F0F0F0',
      padding: '12px 20px',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: '600',
      color: '#666',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    breadcrumb: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '14px',
      color: '#888',
    },
    breadcrumbActive: {
      color: '#FF6B35',
      fontWeight: '600',
    },
    loadingOverlay: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '400px',
      background: 'white',
      borderRadius: '24px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
    },
    loadingSpinner: {
      width: '50px',
      height: '50px',
      border: '4px solid #F0F0F0',
      borderTopColor: '#FF6B35',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
    }
  }

  return (
    <div style={chatPageStyles.container}>
      <div style={chatPageStyles.header}>
        <button
          style={chatPageStyles.backBtn}
          onClick={() => navigate('/customer')}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#FF6B35'
            e.currentTarget.style.color = '#FF6B35'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#F0F0F0'
            e.currentTarget.style.color = '#666'
          }}
        >
          ← Back
        </button>
        <div style={chatPageStyles.breadcrumb}>
          <span>Dashboard</span>
          <span>/</span>
          <span style={chatPageStyles.breadcrumbActive}>{ticket.id}</span>
        </div>
      </div>

      {isLoading ? (
        <div style={chatPageStyles.loadingOverlay}>
          <div style={chatPageStyles.loadingSpinner}></div>
        </div>
      ) : (
        <ChatWindow
          ticket={ticket}
          messages={ticket.messages}
          onSendMessage={handleSendMessage}
          portalType="customer"
        />
      )}
    </div>
  )
}

export default CustomerChat