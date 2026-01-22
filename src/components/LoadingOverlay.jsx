import React from 'react'

function LoadingOverlay() {
  const loadingStyles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 50%, #FFA07A 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
    },
    logoContainer: {
      marginBottom: '40px',
      animation: 'pulse 2s ease-in-out infinite',
    },
    logo: {
      width: '100px',
      height: '100px',
      background: 'white',
      borderRadius: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '48px',
      fontWeight: '800',
      color: '#FF6B35',
      boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
    },
    brandName: {
      color: 'white',
      fontSize: '32px',
      fontWeight: '800',
      marginTop: '20px',
      letterSpacing: '-1px',
    },
    spinnerContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      marginTop: '40px',
    },
    spinner: {
      width: '40px',
      height: '40px',
      border: '4px solid rgba(255,255,255,0.3)',
      borderTopColor: 'white',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
    },
    loadingText: {
      color: 'white',
      fontSize: '16px',
      fontWeight: '500',
    },
    dots: {
      display: 'flex',
      gap: '6px',
      marginTop: '20px',
    },
    dot: {
      width: '12px',
      height: '12px',
      background: 'rgba(255,255,255,0.5)',
      borderRadius: '50%',
      animation: 'bounce 1.4s infinite ease-in-out',
    }
  }

  return (
    <div style={loadingStyles.overlay}>
      <div style={loadingStyles.logoContainer}>
        <div style={loadingStyles.logo}>S</div>
        <div style={loadingStyles.brandName}>SmartSupport</div>
      </div>
      
      <div style={loadingStyles.spinnerContainer}>
        <div style={loadingStyles.spinner}></div>
        <span style={loadingStyles.loadingText}>Loading your dashboard...</span>
      </div>
      
      <div style={loadingStyles.dots}>
        <span style={{...loadingStyles.dot, animationDelay: '0s'}}></span>
        <span style={{...loadingStyles.dot, animationDelay: '0.2s'}}></span>
        <span style={{...loadingStyles.dot, animationDelay: '0.4s'}}></span>
      </div>
    </div>
  )
}

export default LoadingOverlay