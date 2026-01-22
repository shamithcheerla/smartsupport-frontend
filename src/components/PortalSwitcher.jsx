import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function PortalSwitcher({ currentPortal }) {
  const navigate = useNavigate()
  const [isHovered, setIsHovered] = useState(false)

  const targetPortal = currentPortal === 'customer' ? 'agent' : 'customer'
  const buttonText = currentPortal === 'customer' ? 'Switch to Agent Portal' : 'Switch to Customer Portal'
  const buttonIcon = currentPortal === 'customer' ? '🎧' : '👤'

  const handleSwitch = () => {
    navigate(`/${targetPortal}`)
  }

  const buttonStyles = {
    button: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: isHovered 
        ? 'linear-gradient(135deg, #FFFFFF 0%, #FFF0E8 100%)' 
        : 'white',
      color: '#FF6B35',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '50px',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: isHovered 
        ? '0 6px 25px rgba(255, 107, 53, 0.4)' 
        : '0 4px 15px rgba(0,0,0,0.1)',
      transform: isHovered ? 'translateY(-2px) scale(1.02)' : 'translateY(0) scale(1)',
    },
    icon: {
      fontSize: '18px',
    },
    arrow: {
      marginLeft: '4px',
      transition: 'transform 0.3s ease',
      transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
    }
  }

  return (
    <button
      style={buttonStyles.button}
      onClick={handleSwitch}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span style={buttonStyles.icon}>{buttonIcon}</span>
      {buttonText}
      <span style={buttonStyles.arrow}>→</span>
    </button>
  )
}

export default PortalSwitcher