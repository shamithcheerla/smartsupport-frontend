import React from 'react'

function MessageBubble({ message, isOwn }) {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  const bubbleStyles = {
    container: {
      display: 'flex',
      justifyContent: isOwn ? 'flex-end' : 'flex-start',
      marginBottom: '16px',
      animation: 'slideIn 0.3s ease-out',
    },
    wrapper: {
      maxWidth: '70%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: isOwn ? 'flex-end' : 'flex-start',
    },
    bubble: {
      background: isOwn 
        ? 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)' 
        : 'white',
      color: isOwn ? 'white' : '#2D2D2D',
      padding: '14px 20px',
      borderRadius: isOwn 
        ? '20px 20px 4px 20px' 
        : '20px 20px 20px 4px',
      boxShadow: isOwn 
        ? '0 4px 15px rgba(255, 107, 53, 0.25)' 
        : '0 4px 15px rgba(0,0,0,0.05)',
      fontSize: '15px',
      lineHeight: '1.6',
      border: isOwn ? 'none' : '1px solid #F0F0F0',
    },
    senderLabel: {
      fontSize: '12px',
      fontWeight: '600',
      color: isOwn ? '#FF6B35' : '#888',
      marginBottom: '6px',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    timestamp: {
      fontSize: '11px',
      color: isOwn ? 'rgba(255,255,255,0.8)' : '#AAA',
      marginTop: '6px',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    },
    aiTag: {
      background: isOwn ? 'rgba(255,255,255,0.2)' : '#FFF5F0',
      color: isOwn ? 'white' : '#FF6B35',
      padding: '2px 8px',
      borderRadius: '10px',
      fontSize: '10px',
      fontWeight: '700',
      marginLeft: '8px',
    }
  }

  const senderIcon = message.sender === 'customer' ? '👤' : '🎧'
  const senderName = message.sender === 'customer' ? 'Customer' : 'Support Agent'

  return (
    <div style={bubbleStyles.container}>
      <div style={bubbleStyles.wrapper}>
        <div style={bubbleStyles.senderLabel}>
          <span>{senderIcon}</span>
          {senderName}
          {message.isAI && <span style={bubbleStyles.aiTag}>AI Suggested</span>}
        </div>
        <div style={bubbleStyles.bubble}>
          {message.text}
        </div>
        <div style={bubbleStyles.timestamp}>
          <span>✓</span>
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  )
}

export default MessageBubble