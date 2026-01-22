import React, { useContext, useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { AppContext } from '../App'
import PortalSwitcher from '../components/PortalSwitcher'
import LoadingOverlay from '../components/LoadingOverlay'

function BaseLayout({ portalType }) {
  const { currentUser } = useContext(AppContext)
  const [isLoading, setIsLoading] = useState(true)
  const user = portalType === 'customer' ? currentUser.customer : currentUser.agent

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const layoutStyles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF8F5 100%)',
    },
    header: {
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 50%, #FFA07A 100%)',
      padding: '16px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 4px 20px rgba(255, 107, 53, 0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    },
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    logo: {
      width: '45px',
      height: '45px',
      background: 'white',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      fontWeight: '800',
      color: '#FF6B35',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    brandName: {
      color: 'white',
      fontSize: '24px',
      fontWeight: '700',
      letterSpacing: '-0.5px',
    },
    tagline: {
      color: 'rgba(255,255,255,0.9)',
      fontSize: '12px',
      fontWeight: '500',
    },
    userSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'rgba(255,255,255,0.2)',
      padding: '8px 16px',
      borderRadius: '50px',
      backdropFilter: 'blur(10px)',
    },
    avatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      background: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '700',
      color: '#FF6B35',
      fontSize: '14px',
    },
    userName: {
      color: 'white',
      fontWeight: '600',
      fontSize: '14px',
    },
    userRole: {
      color: 'rgba(255,255,255,0.85)',
      fontSize: '12px',
    },
    portalBadge: {
      background: 'white',
      color: '#FF6B35',
      padding: '6px 16px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    main: {
      flex: 1,
      padding: '30px 40px',
      maxWidth: '1400px',
      width: '100%',
      margin: '0 auto',
    },
    footer: {
      background: '#2D2D2D',
      color: 'white',
      padding: '20px 40px',
      textAlign: 'center',
      fontSize: '14px',
    },
    footerLink: {
      color: '#FF6B35',
      textDecoration: 'none',
      fontWeight: '600',
    }
  }

  if (isLoading) {
    return <LoadingOverlay />
  }

  return (
    <div style={layoutStyles.container}>
      <header style={layoutStyles.header}>
        <div style={layoutStyles.logoSection}>
          <div style={layoutStyles.logo}>S</div>
          <div>
            <div style={layoutStyles.brandName}>SmartSupport</div>
            <div style={layoutStyles.tagline}>CloudCRM AI-Powered Help Desk</div>
          </div>
        </div>
        
        <div style={layoutStyles.userSection}>
          <div style={layoutStyles.portalBadge}>
            {portalType === 'customer' ? '👤 Customer Portal' : '🎧 Agent Portal'}
          </div>
          
          <div style={layoutStyles.userInfo}>
            <div style={layoutStyles.avatar}>{user.avatar}</div>
            <div>
              <div style={layoutStyles.userName}>{user.name}</div>
              <div style={layoutStyles.userRole}>
                {portalType === 'customer' ? user.company : user.role}
              </div>
            </div>
          </div>
          
          <PortalSwitcher currentPortal={portalType} />
        </div>
      </header>
      
      <main style={layoutStyles.main}>
        <Outlet />
      </main>
      
      <footer style={layoutStyles.footer}>
        <p>© 2024 SmartSupport by CloudCRM | AI-Driven Customer Support Triage & Resolution System</p>
        <p style={{ marginTop: '8px', opacity: 0.7 }}>
          Prototype Version 1.0 | <span style={layoutStyles.footerLink}>Documentation</span>
        </p>
      </footer>
    </div>
  )
}

export default BaseLayout