import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../App'

function NewTicket() {
  const navigate = useNavigate()
  const { addTicket } = useContext(AppContext)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    description: '',
    priority: 'Medium'
  })
  const [errors, setErrors] = useState({})

  const categories = [
    { value: 'Billing', icon: '💳', desc: 'Payment, subscription, refunds' },
    { value: 'Account Access', icon: '🔐', desc: 'Login issues, password reset' },
    { value: 'Bug Report', icon: '🐛', desc: 'Something not working correctly' },
    { value: 'Feature Question', icon: '❓', desc: 'How to use a feature' },
    { value: 'Other', icon: '📝', desc: 'General inquiries' }
  ]

  const priorities = [
    { value: 'Low', color: '#4CAF50', desc: 'General question' },
    { value: 'Medium', color: '#FF9800', desc: 'Need help soon' },
    { value: 'High', color: '#F44336', desc: 'Urgent issue' }
  ]

  const validate = () => {
    const newErrors = {}
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.category) newErrors.category = 'Please select a category'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    if (formData.description.length < 20) newErrors.description = 'Please provide more details (min 20 characters)'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const newTicket = addTicket({
      ...formData,
      status: 'Open',
      sentiment: 'Neutral',
    })

    navigate(`/customer/chat/${newTicket.id}`)
  }

  const formStyles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto',
      animation: 'fadeIn 0.5s ease-out',
    },
    header: {
      marginBottom: '40px',
    },
    backBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      color: '#FF6B35',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      marginBottom: '20px',
      transition: 'all 0.3s ease',
      background: 'none',
      border: 'none',
    },
    title: {
      fontSize: '32px',
      fontWeight: '800',
      color: '#2D2D2D',
      marginBottom: '8px',
    },
    subtitle: {
      fontSize: '16px',
      color: '#888',
    },
    form: {
      background: 'white',
      borderRadius: '24px',
      padding: '40px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
    },
    formGroup: {
      marginBottom: '28px',
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '700',
      color: '#2D2D2D',
      marginBottom: '10px',
    },
    required: {
      color: '#FF6B35',
    },
    input: {
      width: '100%',
      padding: '16px 20px',
      borderRadius: '12px',
      border: '2px solid #F0F0F0',
      fontSize: '15px',
      outline: 'none',
      transition: 'all 0.3s ease',
    },
    categoryGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '12px',
    },
    categoryOption: {
      padding: '16px',
      borderRadius: '12px',
      border: '2px solid #F0F0F0',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textAlign: 'center',
    },
    categoryIcon: {
      fontSize: '28px',
      marginBottom: '8px',
    },
    categoryLabel: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#2D2D2D',
      marginBottom: '4px',
    },
    categoryDesc: {
      fontSize: '11px',
      color: '#888',
    },
    priorityGroup: {
      display: 'flex',
      gap: '12px',
    },
    priorityOption: {
      flex: 1,
      padding: '16px',
      borderRadius: '12px',
      border: '2px solid #F0F0F0',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textAlign: 'center',
    },
    textarea: {
      width: '100%',
      padding: '16px 20px',
      borderRadius: '12px',
      border: '2px solid #F0F0F0',
      fontSize: '15px',
      outline: 'none',
      resize: 'vertical',
      minHeight: '150px',
      fontFamily: 'inherit',
      transition: 'all 0.3s ease',
    },
    charCount: {
      textAlign: 'right',
      fontSize: '12px',
      color: '#AAA',
      marginTop: '8px',
    },
    error: {
      color: '#F44336',
      fontSize: '13px',
      marginTop: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    submitBtn: {
      width: '100%',
      padding: '18px',
      borderRadius: '12px',
      border: 'none',
      background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C5A 100%)',
      color: 'white',
      fontSize: '16px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      boxShadow: '0 8px 25px rgba(255, 107, 53, 0.35)',
    },
    spinner: {
      width: '20px',
      height: '20px',
      border: '3px solid rgba(255,255,255,0.3)',
      borderTopColor: 'white',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
    }
  }

  return (
    <div style={formStyles.container}>
      <div style={formStyles.header}>
        <button
          style={formStyles.backBtn}
          onClick={() => navigate('/customer')}
          onMouseEnter={(e) => e.target.style.transform = 'translateX(-4px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateX(0)'}
        >
          ← Back to Dashboard
        </button>
        <h1 style={formStyles.title}>Create New Ticket</h1>
        <p style={formStyles.subtitle}>
          Describe your issue and our AI will help route it to the right team
        </p>
      </div>

      <form style={formStyles.form} onSubmit={handleSubmit}>
        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Subject <span style={formStyles.required}>*</span>
          </label>
          <input
            type="text"
            placeholder="Brief summary of your issue"
            value={formData.subject}
            onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
            style={{
              ...formStyles.input,
              borderColor: errors.subject ? '#F44336' : '#F0F0F0'
            }}
            onFocus={(e) => e.target.style.borderColor = '#FF6B35'}
            onBlur={(e) => e.target.style.borderColor = errors.subject ? '#F44336' : '#F0F0F0'}
          />
          {errors.subject && (
            <div style={formStyles.error}>⚠️ {errors.subject}</div>
          )}
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Category <span style={formStyles.required}>*</span>
          </label>
          <div style={formStyles.categoryGrid}>
            {categories.map(cat => (
              <div
                key={cat.value}
                style={{
                  ...formStyles.categoryOption,
                  borderColor: formData.category === cat.value ? '#FF6B35' : '#F0F0F0',
                  background: formData.category === cat.value ? '#FFF5F0' : 'white',
                }}
                onClick={() => setFormData(prev => ({ ...prev, category: cat.value }))}
              >
                <div style={formStyles.categoryIcon}>{cat.icon}</div>
                <div style={formStyles.categoryLabel}>{cat.value}</div>
                <div style={formStyles.categoryDesc}>{cat.desc}</div>
              </div>
            ))}
          </div>
          {errors.category && (
            <div style={formStyles.error}>⚠️ {errors.category}</div>
          )}
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>Priority</label>
          <div style={formStyles.priorityGroup}>
            {priorities.map(p => (
              <div
                key={p.value}
                style={{
                  ...formStyles.priorityOption,
                  borderColor: formData.priority === p.value ? p.color : '#F0F0F0',
                  background: formData.priority === p.value ? `${p.color}15` : 'white',
                }}
                onClick={() => setFormData(prev => ({ ...prev, priority: p.value }))}
              >
                <div style={{ 
                  width: '12px', 
                  height: '12px', 
                  background: p.color, 
                  borderRadius: '50%',
                  margin: '0 auto 8px' 
                }}></div>
                <div style={{ fontWeight: '600', color: '#2D2D2D' }}>{p.value}</div>
                <div style={{ fontSize: '12px', color: '#888' }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={formStyles.formGroup}>
          <label style={formStyles.label}>
            Description <span style={formStyles.required}>*</span>
          </label>
          <textarea
            placeholder="Please describe your issue in detail. Include any error messages, steps you've tried, and relevant account information..."
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            style={{
              ...formStyles.textarea,
              borderColor: errors.description ? '#F44336' : '#F0F0F0'
            }}
            onFocus={(e) => e.target.style.borderColor = '#FF6B35'}
            onBlur={(e) => e.target.style.borderColor = errors.description ? '#F44336' : '#F0F0F0'}
          />
          <div style={formStyles.charCount}>
            {formData.description.length}/1000 characters
          </div>
          {errors.description && (
            <div style={formStyles.error}>⚠️ {errors.description}</div>
          )}
        </div>

        <button
          type="submit"
          style={{
            ...formStyles.submitBtn,
            opacity: isSubmitting ? 0.8 : 1,
          }}
          disabled={isSubmitting}
          onMouseEnter={(e) => {
            if (!isSubmitting) {
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 12px 35px rgba(255, 107, 53, 0.45)'
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.35)'
          }}
        >
          {isSubmitting ? (
            <>
              <div style={formStyles.spinner}></div>
              Submitting...
            </>
          ) : (
            <>
              Submit Ticket
              <span>🚀</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default NewTicket