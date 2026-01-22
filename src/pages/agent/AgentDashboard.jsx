import React, { useContext, useState, useEffect } from 'react'
import { AppContext } from '../../App'
import HeroSection from '../../components/HeroSection'
import TicketList from '../../components/TicketList'

function AgentDashboard() {
  const { tickets, currentUser } = useContext(AppContext)
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState('new')

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const newTickets = tickets.filter(t => t.status === 'Open')
  const inProgressTickets = tickets.filter(t => t.status === 'In Progress')
  const resolvedTickets = tickets.filter(t => t.status === 'Resolved')

  const stats = [
    { value: tickets.length, label: 'Total Tickets' },
    { value: newTickets.length, label: 'New Tickets' },
    { value: inProgressTickets.length, label: 'In Progress' },
    { value: resolvedTickets.length, label: 'Resolved Today' },
  ]

  const tabs = [
    { id: 'new', label: 'New Tickets', count: newTickets.length, icon: '🆕' },
    { id: 'progress', label: 'In Progress', count: inProgressTickets.length, icon: '⏳' },
    { id: 'resolved', label: 'Resolved', count: resolvedTickets.length, icon: '✅' },
    { id: 'all', label: 'All Tickets', count: tickets.length, icon: '📋' },
  ]

  const getActiveTickets = () => {
    switch (activeTab) {
      case 'new': return newTickets
      case 'progress': return inProgressTickets
      case 'resolved': return resolvedTickets
      default: return tickets
    }
  }

  const dashboardStyles = {
    container: {
      opacity: isVisible ? 1 : 0,
      transition: 'opacity 0.5s ease-out',
    },
    quickActions: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      marginBottom: '30px',
      animation: 'fadeIn 0.5s ease-out 0.2s forwards',
      opacity: 0,
    },
    actionCard: {
      background: 'white',
      borderRadius: '16px',
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      border: '1px solid #F5F5F5',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    actionIcon: {
      width: '50px',
      height: '50px',
      background: '#FFF5F0',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
    },
    actionInfo: {
      flex: 1,
    },
    actionTitle: {
      fontSize: '14px',
      fontWeight: '700',
      color: '#2D2D2D',
      marginBottom: '4px',
    },
    actionValue: {
      fontSize: '24px',
      fontWeight: '800',
      color: '#FF6B35',
    },
    tabsContainer: {
      display: 'flex',
      gap: '12px',
      marginBottom: '24px',
      background: 'white',
      padding: '8px',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      animation: 'fadeIn 0.5s ease-out 0.3s forwards',
      opacity: 0,
    },
    tab: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      padding: '14px 20px',
      borderRadius: '12px',
      border: 'none',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    tabCount: {
      padding: '4px 10px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '700',
    },
    aiInsights: {
      background: 'linear-gradient(135deg, #FFF5F0 0%, #FFFFFF 100%)',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '30px',
      border: '1px solid #FFE0D0',
      animation: 'fadeIn 0.5s ease-out 0.4s forwards',
      opacity: 0,
    },
    insightHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '16px',
    },
    insightIcon: {
      width: '40px',
      height: '40px',
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      color: 'white',
    },
    insightTitle: {
      fontSize: '16px',
      fontWeight: '700',
      color: '#2D2D2D',
    },
    insightCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '12px',
    },
    insightCard: {
      background: 'white',
      padding: '16px',
      borderRadius: '12px',
      border: '1px solid #F0F0F0',
    },
    insightLabel: {
      fontSize: '12px',
      color: '#888',
      marginBottom: '4px',
    },
    insightValue: {
      fontSize: '18px',
      fontWeight: '700',
      color: '#2D2D2D',
    }
  }

  const actionCards = [
    { icon: '🔥', title: 'High Priority', value: tickets.filter(t => t.priority === 'High').length },
    { icon: '😠', title: 'Angry Sentiment', value: tickets.filter(t => t.sentiment === 'Angry').length },
    { icon: '⏰', title: 'Avg Response', value: '< 15m' },
    { icon: '📈', title: 'Resolution Rate', value: '94%' },
  ]

  return (
    <div style={dashboardStyles.container}>
      <HeroSection 
        userName={currentUser.agent.name.split(' ')[0]}
        portalType="agent"
        stats={stats}
      />

      <div style={dashboardStyles.quickActions}>
        {actionCards.map((card, index) => (
          <div
            key={index}
            style={dashboardStyles.actionCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 107, 53, 0.12)'
              e.currentTarget.style.borderColor = '#FFE0D0'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)'
              e.currentTarget.style.borderColor = '#F5F5F5'
            }}
          >
            <div style={dashboardStyles.actionIcon}>{card.icon}</div>
            <div style={dashboardStyles.actionInfo}>
              <div style={dashboardStyles.actionTitle}>{card.title}</div>
              <div style={dashboardStyles.actionValue}>{card.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={dashboardStyles.aiInsights}>
        <div style={dashboardStyles.insightHeader}>
          <div style={dashboardStyles.insightIcon}>🤖</div>
          <div style={dashboardStyles.insightTitle}>AI-Powered Insights</div>
        </div>
        <div style={dashboardStyles.insightCards}>
          <div style={dashboardStyles.insightCard}>
            <div style={dashboardStyles.insightLabel}>Most Common Issue</div>
            <div style={dashboardStyles.insightValue}>Billing Disputes</div>
          </div>
          <div style={dashboardStyles.insightCard}>
            <div style={dashboardStyles.insightLabel}>Suggested KB Article</div>
            <div style={dashboardStyles.insightValue}>Pro Plan Features</div>
          </div>
          <div style={dashboardStyles.insightCard}>
            <div style={dashboardStyles.insightLabel}>Sentiment Trend</div>
            <div style={dashboardStyles.insightValue}>↗️ Improving</div>
          </div>
          <div style={dashboardStyles.insightCard}>
            <div style={dashboardStyles.insightLabel}>Auto-Triaged Today</div>
            <div style={dashboardStyles.insightValue}>23 Tickets</div>
          </div>
        </div>
      </div>

      <div style={dashboardStyles.tabsContainer}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            style={{
              ...dashboardStyles.tab,
              background: activeTab === tab.id 
                ? 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)' 
                : 'transparent',
              color: activeTab === tab.id ? 'white' : '#666',
            }}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.icon}</span>
            {tab.label}
            <span style={{
              ...dashboardStyles.tabCount,
              background: activeTab === tab.id ? 'rgba(255,255,255,0.25)' : '#F5F5F5',
              color: activeTab === tab.id ? 'white' : '#666',
            }}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <TicketList 
        tickets={getActiveTickets()}
        portalType="agent"
        title={tabs.find(t => t.id === activeTab)?.label || 'Tickets'}
        showFilters={false}
      />
    </div>
  )
}

export default AgentDashboard