export const fadeIn = {
  initial: { opacity: 0, transform: 'translateY(20px)' },
  animate: { opacity: 1, transform: 'translateY(0)' },
  transition: { duration: 0.5, ease: 'easeOut' }
}

export const slideIn = {
  initial: { opacity: 0, transform: 'translateX(-30px)' },
  animate: { opacity: 1, transform: 'translateX(0)' },
  transition: { duration: 0.4, ease: 'easeOut' }
}

export const slideInRight = {
  initial: { opacity: 0, transform: 'translateX(30px)' },
  animate: { opacity: 1, transform: 'translateX(0)' },
  transition: { duration: 0.4, ease: 'easeOut' }
}

export const scaleIn = {
  initial: { opacity: 0, transform: 'scale(0.9)' },
  animate: { opacity: 1, transform: 'scale(1)' },
  transition: { duration: 0.3, ease: 'easeOut' }
}

export const bounceIn = {
  initial: { opacity: 0, transform: 'scale(0.3)' },
  animate: { opacity: 1, transform: 'scale(1)' },
  transition: { 
    duration: 0.5, 
    ease: [0.68, -0.55, 0.265, 1.55]
  }
}

export const staggerChildren = (staggerTime = 0.1) => ({
  animate: {
    transition: {
      staggerChildren: staggerTime
    }
  }
})

export const hoverScale = {
  scale: 1.05,
  transition: { duration: 0.2 }
}

export const hoverLift = {
  transform: 'translateY(-5px)',
  boxShadow: '0 12px 30px rgba(255, 107, 53, 0.15)',
  transition: { duration: 0.3 }
}

export const tapScale = {
  scale: 0.95,
  transition: { duration: 0.1 }
}

export const pulseAnimation = `
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.8; }
  }
`

export const shimmerAnimation = `
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
`

export const floatAnimation = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
`

export const spinAnimation = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`

export const bounceAnimation = `
  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-10px); }
    60% { transform: translateY(-5px); }
  }
`

export const typewriterAnimation = `
  @keyframes typewriter {
    from { width: 0; }
    to { width: 100%; }
  }
`

export const glowAnimation = `
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 5px rgba(255, 107, 53, 0.5); }
    50% { box-shadow: 0 0 20px rgba(255, 107, 53, 0.8); }
  }
`

export const createStaggeredDelay = (index, baseDelay = 0.1) => {
  return `${index * baseDelay}s`
}

export const getAnimationStyle = (animationType, delay = 0) => {
  const animations = {
    fadeIn: {
      animation: `fadeIn 0.5s ease-out ${delay}s forwards`,
      opacity: 0
    },
    slideIn: {
      animation: `slideIn 0.4s ease-out ${delay}s forwards`,
      opacity: 0
    },
    scaleIn: {
      animation: `scaleIn 0.3s ease-out ${delay}s forwards`,
      opacity: 0
    },
    bounce: {
      animation: `bounce 2s ease-in-out infinite`
    },
    pulse: {
      animation: `pulse 2s ease-in-out infinite`
    },
    float: {
      animation: `float 3s ease-in-out infinite`
    },
    spin: {
      animation: `spin 1s linear infinite`
    },
    shimmer: {
      animation: `shimmer 2s linear infinite`,
      background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
      backgroundSize: '200% 100%'
    }
  }
  
  return animations[animationType] || {}
}

export const transitionPresets = {
  fast: 'all 0.15s ease',
  normal: 'all 0.3s ease',
  slow: 'all 0.5s ease',
  bounce: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  smooth: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
}

export const colorTransitions = {
  primary: {
    default: '#FF6B35',
    hover: '#E55A2B',
    active: '#CC4D22'
  },
  secondary: {
    default: '#FFF5F0',
    hover: '#FFE8E0',
    active: '#FFD8CC'
  },
  success: {
    default: '#4CAF50',
    hover: '#43A047',
    active: '#388E3C'
  },
  warning: {
    default: '#FF9800',
    hover: '#F57C00',
    active: '#E65100'
  },
  danger: {
    default: '#F44336',
    hover: '#E53935',
    active: '#D32F2F'
  }
}

export const shadowPresets = {
  none: 'none',
  sm: '0 2px 8px rgba(0,0,0,0.05)',
  md: '0 4px 20px rgba(0,0,0,0.08)',
  lg: '0 10px 40px rgba(0,0,0,0.12)',
  xl: '0 20px 60px rgba(0,0,0,0.15)',
  orange: '0 8px 25px rgba(255, 107, 53, 0.35)',
  orangeHover: '0 12px 35px rgba(255, 107, 53, 0.45)'
}

export const borderRadiusPresets = {
  none: '0',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  xxl: '24px',
  full: '9999px'
}

export default {
  fadeIn,
  slideIn,
  slideInRight,
  scaleIn,
  bounceIn,
  staggerChildren,
  hoverScale,
  hoverLift,
  tapScale,
  getAnimationStyle,
  transitionPresets,
  colorTransitions,
  shadowPresets,
  borderRadiusPresets
}