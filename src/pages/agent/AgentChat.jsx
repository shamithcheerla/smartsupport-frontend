import React, { useContext, useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../../App'
import ChatWindow from '../../components/ChatWindow'
import { mockAISuggestions } from '../../data/mockAI'
import { mockKBArticles } from '../../data/mockKB'

function AgentChat() {
  const { ticketId } = useParams()
  const navigate = useNavigate()
  const { tickets, addMessage, updateTicketStatus } = useContext(AppContext)
  const [isLoading, setIsLoading] = useState(true)
  const [showKB, setShowKB] = useState(true)
  const [showSimilar, setShowSimilar] = useState(true)

  const ticket = tickets.find(t => t.id === ticketId)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (ticket && ticket.status === 'Open') {
      updateTicketStatus(ticketId, 'In Progress')
    }
  }, [ticket])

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
          The ticket you're looking for doesn't exist.
        </p>
        <button
          onClick={() => navigate('/agent')}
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

  const relevantKB = mockKBArticles.filter(
    article => article.category === ticket.category || article.tags.includes(ticket.category.toLowerCase())
  ).slice(0, 3)

  const suggestions = mockAISuggestions[ticket.category] || mockAISuggestions['default']

  const handleSendMessage = (text) => {
    addMessage(ticketId, {
      sender: 'agent',
      text: text,
    })
  }

  const handleResolve = () => {
    updateTicketStatus(ticketId, 'Resolved')
    navigate('/agent')
  }

  const agentChatStyles = {
    container: {
      display: 'grid',
      gridTemplateColumns: '1fr 380px',
      gap: '24px',
      animation: 'fadeIn 0.5s ease-out',
    },
    mainArea: {
      display: 'flex',
      flexDirection: 'column',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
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
    resolveBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: 'linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%)',
      color: 'white',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)',
    },
    sidebar: {
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    sidePanel: {
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      overflow: 'hidden',
    },
    panelHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 20px',
      background: '#FAFAFA',
      borderBottom: '1px solid #F0F0F0',
      cursor: 'pointer',
    },
    panelTitle: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontSize: '14px',
      fontWeight: '700',
      color: '#2D2D2D',
    },
    panelIcon: {
      width: '28px',
      height: '28px',
      background: '#FFF5F0',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px',
    },
    panelToggle: {
      color: '#888',
      fontSize: '12px',
    },
    panelContent: {
      padding: '16px 20px',
    },
    kbArticle: {
      padding: '14px',
      background: '#FAFAFA',
      borderRadius: '10px',
      marginBottom: '10px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      border: '1px solid transparent',
    },
    kbTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#2D2D2D',
      marginBottom: '4px',
    },
    kbExcerpt: {
      fontSize: '12px',
      color: '#888',
      lineHeight: '1.5',
    },
    kbTag: {
      display: 'inline-block',
      background: '#FFE0D0',
      color: '#FF6B35',
      padding: '2px 8px',
      borderRadius: '6px',
      fontSize: '10px',
      fontWeight: '600',
      marginTop: '8px',
    },
    similarTicket: {
      padding: '14px',
      background: '#FAFAFA',
      borderRadius: '10px',
      marginBottom: '10px',
      border: '1px solid transparent',
      transition: 'all 0.3s ease',
    },
    similarHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '8px',
    },
    similarId: {
      background: '#E8F5E9',
      color: '#388E3C',
      padding: '3px 10px',
      borderRadius: '6px',
      fontSize: '11px',
      fontWeight: '700',
    },
    similarDate: {
      fontSize: '11px',
      color: '#AAA',
    },
    similarTitle: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#2D2D2D',
      marginBottom: '6px',
    },
    similarResolution: {
      fontSize: '12px',
      color: '#666',
      lineHeight: '1.5',
      padding: '8px 10px',
      background: '#E8F5E9',
      borderRadius: '6px',
      borderLeft: '3px solid #4CAF50',
    },
    ticketInfo: {
      background: 'white',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    },
    infoRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid #F5F5F5',
    },
    infoLabel: {
      fontSize: '13px',
      color: '#888',
    },
    infoValue: {
      fontSize: '13px',
      fontWeight: '600',
      color: '#2D2D2D',
    },
    loadingOverlay: {
      gridColumn: '1 / -1',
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

  if (isLoading) {
    return (
      <div style={agentChatStyles.container}>
        <div style={agentChatStyles.loadingOverlay}>
          <div style={agentChatStyles.loadingSpinner}></div>
        </div>
      </div>
    )
  }

  return (
    <div style={agentChatStyles.container}>
      <div style={agentChatStyles.mainArea}>
        <div style={agentChatStyles.header}>
          <button
            style={agentChatStyles.backBtn}
            onClick={() => navigate('/agent')}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#FF6B35'
              e.currentTarget.style.color = '#FF6B35'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#F0F0F0'
              e.currentTarget.style.color = '#666'
            }}
          >
            ← Back to Queue
          </button>
          <button
            style={agentChatStyles.resolveBtn}
            onClick={handleResolve}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 6px 20px rgba(76, 175, 80, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 4px 15px rgba(76, 175, 80, 0.3)'
            }}
          >
            ✓ Mark as Resolved
          </button>
        </div>

        <ChatWindow
          ticket={ticket}
          messages={ticket.messages}
          onSendMessage={handleSendMessage}
          portalType="agent"
          suggestions={suggestions}
        />
      </div>

      <div style={agentChatStyles.sidebar}>
        <div style={agentChatStyles.ticketInfo}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#2D2D2D' }}>
            📋 Ticket Details
          </h3>
          <div style={agentChatStyles.infoRow}>
            <span style={agentChatStyles.infoLabel}>Customer</span>
            <span style={agentChatStyles.infoValue}>{ticket.customerName}</span>
          </div>
          <div style={agentChatStyles.infoRow}>
            <span style={agentChatStyles.infoLabel}>Email</span>
            <span style={agentChatStyles.infoValue}>{ticket.customerEmail}</span>
          </div>
          <div style={agentChatStyles.infoRow}>
            <span style={agentChatStyles.infoLabel}>Category</span>
            <span style={agentChatStyles.infoValue}>{ticket.category}</span>
          </div>
          <div style={agentChatStyles.infoRow}>
            <span style={agentChatStyles.infoLabel}>Priority</span>
            <span style={{
              ...agentChatStyles.infoValue,
              color: ticket.priority === 'High' ? '#F44336' : ticket.priority === 'Medium' ? '#FF9800' : '#4CAF50'
            }}>{ticket.priority}</span>
          </div>
          <div style={{ ...agentChatStyles.infoRow, borderBottom: 'none' }}>
            <span style={agentChatStyles.infoLabel}>Sentiment</span>
            <span style={agentChatStyles.infoValue}>{ticket.sentiment}</span>
          </div>
        </div>

        <div style={agentChatStyles.sidePanel}>
          <div 
            style={agentChatStyles.panelHeader}
            onClick={() => setShowKB(!showKB)}
          >
            <div style={agentChatStyles.panelTitle}>
              <span style={agentChatStyles.panelIcon}>📚</span>
              Relevant KB Articles
            </div>
            <span style={agentChatStyles.panelToggle}>{showKB ? '▼' : '▶'}</span>
          </div>
          {showKB && (
            <div style={agentChatStyles.panelContent}>
              {relevantKB.length > 0 ? relevantKB.map((article, idx) => (
                <div
                  key={idx}
                  style={agentChatStyles.kbArticle}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#FF6B35'
                    e.currentTarget.style.background = '#FFF8F5'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'transparent'
                    e.currentTarget.style.background = '#FAFAFA'
                  }}
                >
                  <div style={agentChatStyles.kbTitle}>{article.title}</div>
                  <div style={agentChatStyles.kbExcerpt}>{article.excerpt}</div>
                  <span style={agentChatStyles.kbTag}>{article.category}</span>
                </div>
              )) : (
                <p style={{ fontSize: '13px', color: '#888', textAlign: 'center' }}>
                  No relevant articles found
                </p>
              )}
            </div>
          )}
        </div>

        <div style={agentChatStyles.sidePanel}>
          <div 
            style={agentChatStyles.panelHeader}
            onClick={() => setShowSimilar(!showSimilar)}
          >
            <div style={agentChatStyles.panelTitle}>
              <span style={agentChatStyles.panelIcon}>🔍</span>
              Similar Resolved Tickets
            </div>
            <span style={agentChatStyles.panelToggle}>{showSimilar ? '▼' : '▶'}</span>
          </div>
          {showSimilar && (
            <div style={agentChatStyles.panelContent}>
              <div style={agentChatStyles.similarTicket}>
                <div style={agentChatStyles.similarHeader}>
                  <span style={agentChatStyles.similarId}>TKT-089 ✓</span>
                  <span style={agentChatStyles.similarDate}>Oct 12, 2024</span>
                </div>
                <div style={agentChatStyles.similarTitle}>
                  Similar billing sync issue after upgrade
                </div>
                <div style={agentChatStyles.similarResolution}>
                  <strong>Resolution:</strong> Delayed billing webhook - customer needed to log out and back in after 15 minutes.
                </div>
              </div>
              <div style={agentChatStyles.similarTicket}>
                <div style={agentChatStyles.similarHeader}>
                  <span style={agentChatStyles.similarId}>TKT-076 ✓</span>
                  <span style={agentChatStyles.similarDate}>Oct 8, 2024</span>
                </div>
                <div style={agentChatStyles.similarTitle}>
                  Pro features not activating
                </div>
                <div style={agentChatStyles.similarResolution}>
                  <strong>Resolution:</strong> Cache clear + session refresh resolved the issue.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AgentChat