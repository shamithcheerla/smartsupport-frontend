import React, { useState } from 'react'

function AIResponseSuggestions({ suggestions, onSelect }) {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const suggestStyles = {
    container: {
      padding: '20px 24px',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '16px',
    },
    aiIcon: {
      width: '36px',
      height: '36px',
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
      color: 'white',
      boxShadow: '0 4px 12px rgba(255, 107, 53, 0.3)',
    },
    title: {
      fontSize: '15px',
      fontWeight: '700',
      color: '#2D2D2D',
    },
    subtitle: {
      fontSize: '12px',
      color: '#888',
    },
    badge: {
      background: '#FFF5F0',
      color: '#FF6B35',
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '700',
      marginLeft: 'auto',
    },
    list: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    suggestion: {
      background: 'white',
      border: '2px solid #F0F0F0',
      borderRadius: '14px',
      padding: '16px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative',
      overflow: 'hidden',
    },
    suggestionActive: {
      borderColor: '#FF6B35',
      boxShadow: '0 4px 20px rgba(255, 107, 53, 0.15)',
    },
    suggestionNumber: {
      position: 'absolute',
      top: '12px',
      right: '12px',
      width: '24px',
      height: '24px',
      background: '#F5F5F5',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: '700',
      color: '#888',
    },
    suggestionText: {
      fontSize: '14px',
      color: '#444',
      lineHeight: '1.6',
      paddingRight: '30px',
    },
    useBtn: {
      marginTop: '12px',
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
      color: 'white',
      border: 'none',
      padding: '8px 20px',
      borderRadius: '20px',
      fontSize: '13px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    kbMatch: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginTop: '10px',
      padding: '8px 12px',
      background: '#FFF8F5',
      borderRadius: '8px',
      fontSize: '12px',
      color: '#FF6B35',
    }
  }

  return (
    <div style={suggestStyles.container}>
      <div style={suggestStyles.header}>
        <div style={suggestStyles.aiIcon}>🤖</div>
        <div>
          <div style={suggestStyles.title}>AI Response Suggestions</div>
          <div style={suggestStyles.subtitle}>Click to use or customize</div>
        </div>
        <span style={suggestStyles.badge}>Powered by RAG</span>
      </div>
      
      <div style={suggestStyles.list}>
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            style={{
              ...suggestStyles.suggestion,
              ...(selectedIndex === index ? suggestStyles.suggestionActive : {}),
              transform: selectedIndex === index ? 'scale(1.01)' : 'scale(1)',
            }}
            onClick={() => setSelectedIndex(index)}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#FFD0C0'
              e.currentTarget.style.transform = 'translateX(4px)'
            }}
            onMouseLeave={(e) => {
              if (selectedIndex !== index) {
                e.currentTarget.style.borderColor = '#F0F0F0'
              }
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            <span style={suggestStyles.suggestionNumber}>{index + 1}</span>
            <p style={suggestStyles.suggestionText}>{suggestion.text}</p>
            
            {suggestion.kbArticle && (
              <div style={suggestStyles.kbMatch}>
                <span>📚</span>
                <span>From KB: {suggestion.kbArticle}</span>
              </div>
            )}
            
            {selectedIndex === index && (
              <button
                style={suggestStyles.useBtn}
                onClick={(e) => {
                  e.stopPropagation()
                  onSelect(suggestion.text)
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.05)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)'
                }}
              >
                Use This Response
                <span>→</span>
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default AIResponseSuggestions