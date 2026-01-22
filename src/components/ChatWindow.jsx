import React, { useState, useRef, useEffect } from 'react'
import MessageBubble from './MessageBubble'
import AIResponseSuggestions from './AIResponseSuggestions'

function ChatWindow({ 
  ticket, 
  messages, 
  onSendMessage, 
  portalType, 
  suggestions = [] 
}) {
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (inputText.trim()) {
      onSendMessage(inputText.trim())
      setInputText('')
      setIsTyping(true)
      setTimeout(() => setIsTyping(false), 2000)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleSuggestionSelect = (suggestion) => {
    setInputText(suggestion)
    inputRef.current?.focus()
  }

  const chatStyles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 280px)',
      minHeight: '500px',
      background: 'white',
      borderRadius: '24px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
      overflow: 'hidden',
      animation: 'fadeIn 0.5s ease-out',
    },
    header: {
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
      padding: '20px 30px',
      color: 'white',
    },
    headerTop: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '10px',
    },
    ticketId: {
      background: 'rgba(255,255,255,0.2)',
      padding: '6px 14px',
      borderRadius: '20px',
      fontSize: '13px',
      fontWeight: '600',
    },
    statusBadge: {
      background: 'white',
      color: '#FF6B35',
      padding: '6px 14px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '700',
    },
    subject: {
      fontSize: '20px',
      fontWeight: '700',
      marginBottom: '6px',
    },
    meta: {
      display: 'flex',
      gap: '20px',
      fontSize: '13px',
      opacity: 0.9,
    },
    messagesArea: {
      flex: 1,
      overflowY: 'auto',
      padding: '24px',
      background: 'linear-gradient(180deg, #FAFAFA 0%, #FFFFFF 100%)',
    },
    typingIndicator: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '16px',
      color: '#888',
      fontSize: '14px',
    },
    typingDots: {
      display: 'flex',
      gap: '4px',
    },
    dot: {
      width: '8px',
      height: '8px',
      background: '#FF6B35',
      borderRadius: '50%',
      animation: 'bounce 1.4s infinite ease-in-out',
    },
    suggestionsArea: {
      borderTop: '1px solid #F0F0F0',
      background: '#FAFAFA',
    },
    inputArea: {
      display: 'flex',
      gap: '12px',
      padding: '20px 24px',
      background: 'white',
      borderTop: '1px solid #F0F0F0',
    },
    textareaWrapper: {
      flex: 1,
      position: 'relative',
    },
    textarea: {
      width: '100%',
      padding: '14px 18px',
      borderRadius: '16px',
      border: '2px solid #F0F0F0',
      fontSize: '15px',
      resize: 'none',
      outline: 'none',
      fontFamily: 'inherit',
      transition: 'all 0.3s ease',
      minHeight: '50px',
      maxHeight: '120px',
    },
    sendBtn: {
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
      color: 'white',
      border: 'none',
      padding: '14px 28px',
      borderRadius: '16px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)',
    },
    charCount: {
      position: 'absolute',
      right: '14px',
      bottom: '10px',
      fontSize: '11px',
      color: '#AAA',
    }
  }

  return (
    <div style={chatStyles.container}>
      <div style={chatStyles.header}>
        <div style={chatStyles.headerTop}>
          <span style={chatStyles.ticketId}>{ticket.id}</span>
          <span style={chatStyles.statusBadge}>{ticket.status}</span>
        </div>
        <h2 style={chatStyles.subject}>{ticket.subject}</h2>
        <div style={chatStyles.meta}>
          <span>📁 {ticket.category}</span>
          <span>🔥 {ticket.priority} Priority</span>
          <span>👤 {ticket.customerName}</span>
        </div>
      </div>
      
      <div style={chatStyles.messagesArea}>
        {messages.map((msg, index) => (
          <MessageBubble 
            key={msg.id || index} 
            message={msg} 
            isOwn={portalType === 'customer' 
              ? msg.sender === 'customer' 
              : msg.sender === 'agent'
            }
          />
        ))}
        
        {isTyping && (
          <div style={chatStyles.typingIndicator}>
            <div style={chatStyles.typingDots}>
              <span style={{...chatStyles.dot, animationDelay: '0s'}}></span>
              <span style={{...chatStyles.dot, animationDelay: '0.2s'}}></span>
              <span style={{...chatStyles.dot, animationDelay: '0.4s'}}></span>
            </div>
            <span>
              {portalType === 'customer' ? 'Agent is typing...' : 'Sending...'}
            </span>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {portalType === 'agent' && suggestions.length > 0 && (
        <div style={chatStyles.suggestionsArea}>
          <AIResponseSuggestions 
            suggestions={suggestions} 
            onSelect={handleSuggestionSelect}
          />
        </div>
      )}
      
      <div style={chatStyles.inputArea}>
        <div style={chatStyles.textareaWrapper}>
          <textarea
            ref={inputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={portalType === 'customer' 
              ? 'Type your message...' 
              : 'Type your response or select a suggestion...'
            }
            style={chatStyles.textarea}
            rows={2}
            onFocus={(e) => {
              e.target.style.borderColor = '#FF6B35'
              e.target.style.boxShadow = '0 0 0 4px rgba(255, 107, 53, 0.1)'
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#F0F0F0'
              e.target.style.boxShadow = 'none'
            }}
          />
          <span style={chatStyles.charCount}>
            {inputText.length}/500
          </span>
        </div>
        <button
          style={{
            ...chatStyles.sendBtn,
            opacity: inputText.trim() ? 1 : 0.6,
          }}
          onClick={handleSend}
          disabled={!inputText.trim()}
          onMouseEnter={(e) => {
            if (inputText.trim()) {
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 6px 20px rgba(255, 107, 53, 0.4)'
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 53, 0.3)'
          }}
        >
          Send
          <span>📤</span>
        </button>
      </div>
    </div>
  )
}

export default ChatWindow