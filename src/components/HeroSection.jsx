import React, { useState, useEffect } from 'react'

function HeroSection({ userName, portalType, stats }) {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    setIsVisible(true)
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const getGreeting = () => {
    const hour = currentTime.getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 17) return 'Good Afternoon'
    return 'Good Evening'
  }

  const heroStyles = {
    container: {
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 30%, #FFA07A 60%, #FFB899 100%)',
      borderRadius: '24px',
      padding: '50px',
      marginBottom: '40px',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 20px 60px rgba(255, 107, 53, 0.3)',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s ease-out',
    },
    pattern: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: '400px',
      height: '400px',
      background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
      borderRadius: '50%',
      transform: 'translate(30%, -30%)',
    },
    pattern2: {
      position: 'absolute',
      bottom: 0,
      left: '20%',
      width: '200px',
      height: '200px',
      background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
      borderRadius: '50%',
      transform: 'translateY(50%)',
    },
    floatingIcon: {
      position: 'absolute',
      top: '30px',
      right: '40px',
      fontSize: '80px',
      opacity: 0.2,
      animation: 'float 3s ease-in-out infinite',
    },
    content: {
      position: 'relative',
      zIndex: 2,
    },
    greeting: {
      color: 'rgba(255,255,255,0.9)',
      fontSize: '18px',
      fontWeight: '500',
      marginBottom: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    greetingIcon: {
      fontSize: '24px',
      animation: 'bounce 2s ease-in-out infinite',
    },
    welcomeText: {
      color: 'white',
      fontSize: '42px',
      fontWeight: '800',
      marginBottom: '12px',
      letterSpacing: '-1px',
      textShadow: '0 2px 20px rgba(0,0,0,0.1)',
    },
    subtitle: {
      color: 'rgba(255,255,255,0.9)',
      fontSize: '18px',
      fontWeight: '400',
      marginBottom: '30px',
      maxWidth: '600px',
      lineHeight: '1.6',
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '20px',
      maxWidth: '800px',
    },
    statCard: {
      background: 'rgba(255,255,255,0.2)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      padding: '20px 24px',
      transition: 'all 0.3s ease',
      cursor: 'default',
    },
    statValue: {
      color: 'white',
      fontSize: '36px',
      fontWeight: '800',
      marginBottom: '4px',
    },
    statLabel: {
      color: 'rgba(255,255,255,0.85)',
      fontSize: '14px',
      fontWeight: '500',
    },
    timeDisplay: {
      position: 'absolute',
      bottom: '20px',
      right: '30px',
      color: 'rgba(255,255,255,0.7)',
      fontSize: '14px',
      fontWeight: '500',
    }
  }

  const portalIcon = portalType === 'customer' ? '🎯' : '🚀'
  const portalMessage = portalType === 'customer' 
    ? 'Track your support tickets and get instant AI-powered assistance'
    : 'Manage customer tickets with AI-powered insights and suggestions'

  return (
    <div style={heroStyles.container}>
      <div style={heroStyles.pattern}></div>
      <div style={heroStyles.pattern2}></div>
      <div style={heroStyles.floatingIcon}>{portalIcon}</div>
      
      <div style={heroStyles.content}>
        <div style={heroStyles.greeting}>
          <span style={heroStyles.greetingIcon}>👋</span>
          {getGreeting()},
        </div>
        <h1 style={heroStyles.welcomeText}>Welcome back, {userName}!</h1>
        <p style={heroStyles.subtitle}>{portalMessage}</p>
        
        <div style={heroStyles.statsGrid}>
          {stats.map((stat, index) => (
            <div 
              key={index} 
              style={{
                ...heroStyles.statCard,
                animationDelay: `${index * 0.1}s`,
                animation: 'fadeIn 0.5s ease-out forwards',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.3)'
                e.currentTarget.style.transform = 'translateY(-5px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={heroStyles.statValue}>{stat.value}</div>
              <div style={heroStyles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div style={heroStyles.timeDisplay}>
        {currentTime.toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })} • {currentTime.toLocaleTimeString()}
      </div>
    </div>
  )
}

export default HeroSection