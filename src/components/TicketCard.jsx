import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function TicketCard({ ticket, portalType, onAction }) {
  const navigate = useNavigate()
  const [isHovered, setIsHovered] = useState(false)

  const getPriorityColor = (priority) => {
    const colors = {
      'High': { bg: '#FFE5E5', text: '#D32F2F', border: '#FFCDD2' },
      'Medium': { bg: '#FFF3E0', text: '#F57C00', border: '#FFE0B2' },
      'Low': { bg: '#E8F5E9', text: '#388E3C', border: '#C8E6C9' }
    }
    return colors[priority] || colors['Low']
  }

  const getSentimentColor = (sentiment) => {
    const colors = {
      'Angry': { bg: '#FFEBEE', text: '#C62828', icon: '😠' },
      'Frustrated': { bg: '#FFF3E0', text: '#E65100', icon: '😤' },
      'Neutral': { bg: '#E3F2FD', text: '#1565C0', icon: '😐' },
      'Positive': { bg: '#E8F5E9', text: '#2E7D32', icon: '😊' }
    }
    return colors[sentiment] || colors['Neutral']
  }

  const getStatusColor = (status) => {
    const colors = {
      'Open': { bg: '#E3F2FD', text: '#1976D2' },
      'In Progress': { bg: '#FFF8E1', text: '#F9A825' },
      'Resolved': { bg: '#E8F5E9', text: '#388E3C' },
      'Closed': { bg: '#ECEFF1', text: '#546E7A' }
    }
    return colors[status] || colors['Open']
  }

  const priorityStyle = getPriorityColor(ticket.priority)
  const sentimentStyle = getSentimentColor(ticket.sentiment)
  const statusStyle = getStatusColor(ticket.status)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)
    
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return date.toLocaleDateString()
  }

  const handleClick = () => {
    const basePath = portalType === 'customer' ? '/customer' : '/agent'
    navigate(`${basePath}/chat/${ticket.id}`)
  }

  const cardStyles = {
    container: {
      background: 'white',
      borderRadius: '16px',
      padding: '24px',
      boxShadow: isHovered 
        ? '0 12px 40px rgba(255, 107, 53, 0.15)' 
        : '0 4px 20px rgba(0,0,0,0.05)',
      border: `1px solid ${isHovered ? '#FFE0D0' : '#F0F0F0'}`,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
      animation: 'fadeIn 0.5s ease-out forwards',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '16px',
    },
    ticketId: {
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
      color: 'white',
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '700',
    },
    badges: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
    },
    badge: {
      padding: '4px 12px',
      borderRadius: '20px',
      fontSize: '11px',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    },
    subject: {
      fontSize: '18px',
      fontWeight: '700',
      color: '#2D2D2D',
      marginBottom: '10px',
      lineHeight: '1.4',
    },
    description: {
      fontSize: '14px',
      color: '#666',
      lineHeight: '1.6',
      marginBottom: '16px',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: '16px',
      borderTop: '1px solid #F0F0F0',
    },
    meta: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      fontSize: '13px',
      color: '#888',
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    actionBtn: {
      background: isHovered 
        ? 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)' 
        : '#FFF5F0',
      color: isHovered ? 'white' : '#FF6B35',
      border: 'none',
      padding: '10px 20px',
      borderRadius: '25px',
      fontSize: '13px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    }
  }

  return (
    <div
      style={cardStyles.container}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div style={cardStyles.header}>
        <span style={cardStyles.ticketId}>{ticket.id}</span>
        <div style={cardStyles.badges}>
          <span style={{
            ...cardStyles.badge,
            background: priorityStyle.bg,
            color: priorityStyle.text,
            border: `1px solid ${priorityStyle.border}`
          }}>
            🔥 {ticket.priority}
          </span>
          <span style={{
            ...cardStyles.badge,
            background: sentimentStyle.bg,
            color: sentimentStyle.text,
          }}>
            {sentimentStyle.icon} {ticket.sentiment}
          </span>
          <span style={{
            ...cardStyles.badge,
            background: statusStyle.bg,
            color: statusStyle.text,
          }}>
            {ticket.status}
          </span>
        </div>
      </div>
      
      <h3 style={cardStyles.subject}>{ticket.subject}</h3>
      <p style={cardStyles.description}>{ticket.description}</p>
      
      <div style={cardStyles.footer}>
        <div style={cardStyles.meta}>
          <span style={cardStyles.metaItem}>
            📁 {ticket.category}
          </span>
          <span style={cardStyles.metaItem}>
            🕐 {formatDate(ticket.createdAt)}
          </span>
          <span style={cardStyles.metaItem}>
            💬 {ticket.messages?.length || 0} messages
          </span>
        </div>
        <button style={cardStyles.actionBtn} onClick={(e) => {
          e.stopPropagation()
          if (onAction) onAction(ticket)
          else handleClick()
        }}>
          {portalType === 'customer' ? 'View Chat' : 'Respond'} →
        </button>
      </div>
    </div>
  )
}

export default TicketCard