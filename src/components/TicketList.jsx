import React, { useState } from 'react'
import TicketCard from './TicketCard'

function TicketList({ tickets, portalType, title, showFilters = true }) {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  const filterOptions = [
    { value: 'all', label: 'All Tickets', icon: '📋' },
    { value: 'Open', label: 'Open', icon: '🔵' },
    { value: 'In Progress', label: 'In Progress', icon: '🟡' },
    { value: 'Resolved', label: 'Resolved', icon: '🟢' },
  ]

  const filteredTickets = tickets
    .filter(ticket => {
      if (filter !== 'all' && ticket.status !== filter) return false
      if (searchTerm && !ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !ticket.description.toLowerCase().includes(searchTerm.toLowerCase())) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt)
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt)
      if (sortBy === 'priority') {
        const priorityOrder = { 'High': 0, 'Medium': 1, 'Low': 2 }
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      return 0
    })

  const listStyles = {
    container: {
      marginTop: '20px',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      flexWrap: 'wrap',
      gap: '16px',
    },
    titleSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    title: {
      fontSize: '24px',
      fontWeight: '700',
      color: '#2D2D2D',
    },
    count: {
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
      color: 'white',
      padding: '4px 14px',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '700',
    },
    controls: {
      display: 'flex',
      gap: '12px',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    searchContainer: {
      position: 'relative',
    },
    searchIcon: {
      position: 'absolute',
      left: '14px',
      top: '50%',
      transform: 'translateY(-50%)',
      fontSize: '16px',
      opacity: 0.5,
    },
    searchInput: {
      padding: '12px 16px 12px 42px',
      borderRadius: '12px',
      border: '2px solid #F0F0F0',
      fontSize: '14px',
      width: '260px',
      outline: 'none',
      transition: 'all 0.3s ease',
    },
    filterGroup: {
      display: 'flex',
      gap: '8px',
      background: '#F8F8F8',
      padding: '4px',
      borderRadius: '12px',
    },
    filterBtn: {
      padding: '10px 16px',
      borderRadius: '10px',
      border: 'none',
      fontSize: '13px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    sortSelect: {
      padding: '12px 16px',
      borderRadius: '12px',
      border: '2px solid #F0F0F0',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      outline: 'none',
      background: 'white',
    },
    grid: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    emptyState: {
      textAlign: 'center',
      padding: '60px 20px',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    },
    emptyIcon: {
      fontSize: '64px',
      marginBottom: '16px',
    },
    emptyTitle: {
      fontSize: '20px',
      fontWeight: '700',
      color: '#2D2D2D',
      marginBottom: '8px',
    },
    emptyText: {
      fontSize: '14px',
      color: '#888',
    }
  }

  return (
    <div style={listStyles.container}>
      <div style={listStyles.header}>
        <div style={listStyles.titleSection}>
          <h2 style={listStyles.title}>{title}</h2>
          <span style={listStyles.count}>{filteredTickets.length}</span>
        </div>
        
        {showFilters && (
          <div style={listStyles.controls}>
            <div style={listStyles.searchContainer}>
              <span style={listStyles.searchIcon}>🔍</span>
              <input
                type="text"
                placeholder="Search tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={listStyles.searchInput}
                onFocus={(e) => {
                  e.target.style.borderColor = '#FF6B35'
                  e.target.style.boxShadow = '0 0 0 4px rgba(255, 107, 53, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#F0F0F0'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
            
            <div style={listStyles.filterGroup}>
              {filterOptions.map(option => (
                <button
                  key={option.value}
                  style={{
                    ...listStyles.filterBtn,
                    background: filter === option.value 
                      ? 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)' 
                      : 'transparent',
                    color: filter === option.value ? 'white' : '#666',
                  }}
                  onClick={() => setFilter(option.value)}
                >
                  {option.icon} {option.label}
                </button>
              ))}
            </div>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={listStyles.sortSelect}
            >
              <option value="newest">📅 Newest First</option>
              <option value="oldest">📅 Oldest First</option>
              <option value="priority">🔥 Priority</option>
            </select>
          </div>
        )}
      </div>
      
      <div style={listStyles.grid}>
        {filteredTickets.length > 0 ? (
          filteredTickets.map((ticket, index) => (
            <div
              key={ticket.id}
              style={{
                animationDelay: `${index * 0.1}s`,
                animation: 'slideIn 0.4s ease-out forwards',
                opacity: 0,
              }}
            >
              <TicketCard ticket={ticket} portalType={portalType} />
            </div>
          ))
        ) : (
          <div style={listStyles.emptyState}>
            <div style={listStyles.emptyIcon}>📭</div>
            <div style={listStyles.emptyTitle}>No tickets found</div>
            <div style={listStyles.emptyText}>
              {searchTerm 
                ? 'Try adjusting your search or filters' 
                : 'You\'re all caught up!'}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TicketList