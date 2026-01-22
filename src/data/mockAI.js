export const mockAISuggestions = {
  'Billing': [
    {
      text: 'Thank you for reaching out about your billing concern. I can see that you recently upgraded your plan. After upgrading, it can take up to 15 minutes for all features to activate. Please try logging out and logging back in. If the issue persists after 15 minutes, I\'ll be happy to escalate this to our billing team.',
      kbArticle: 'Pro Plan Feature Activation Delay',
      confidence: 95
    },
    {
      text: 'I apologize for the inconvenience you\'re experiencing with your account features. Our billing system syncs with your account permissions, and occasionally there can be a brief delay. Let me verify your subscription status and ensure your Pro features are properly activated.',
      kbArticle: 'How Billing Upgrades Sync with Account Permissions',
      confidence: 88
    }
  ],
  'Bug Report': [
    {
      text: 'I\'m sorry to hear you\'re experiencing issues with the dashboard. Let\'s try a few troubleshooting steps: 1) Please clear your browser cache and cookies, 2) Try accessing CloudCRM in an incognito/private window, 3) If possible, test with a different browser. This often resolves display issues.',
      kbArticle: 'Troubleshooting Dashboard Loading Issues',
      confidence: 92
    },
    {
      text: 'Thank you for reporting this dashboard issue. Our team is aware of intermittent loading problems affecting some users. As a quick fix, please try refreshing the page (Ctrl+F5 for a hard refresh). I\'m also logging this for our engineering team to investigate further.',
      kbArticle: null,
      confidence: 78
    }
  ],
  'Feature Question': [
    {
      text: 'Great question! To export your leads to CSV: Navigate to the Leads section → Select the leads you want to export (or use Select All) → Click the "Export" button in the top-right corner → Choose "CSV" format → Your file will download automatically. Let me know if you need help with any specific export options!',
      kbArticle: 'Exporting Leads and Contacts to CSV',
      confidence: 96
    },
    {
      text: 'I\'d be happy to help you with the export feature! CloudCRM supports exporting data in multiple formats including CSV, Excel, and PDF. For leads specifically, you can also customize which fields to include in your export. Would you like me to walk you through the advanced export options?',
      kbArticle: 'Exporting Leads and Contacts to CSV',
      confidence: 85
    }
  ],
  'Account Access': [
    {
      text: 'I understand how frustrating it can be when you can\'t access your account. For password reset issues: 1) Please ensure you\'re using the email address registered with your CloudCRM account, 2) Check your spam/junk folder for the reset email, 3) The reset link expires after 24 hours. If you still haven\'t received the email, I can manually trigger a new password reset for you.',
      kbArticle: 'Password Reset and Account Recovery',
      confidence: 94
    },
    {
      text: 'I\'m sorry you\'re having trouble resetting your password. This sometimes happens if there\'s a typo in the email address or if your email provider is blocking our messages. Let me verify your account email and send a fresh password reset link directly. Could you confirm the email address associated with your account?',
      kbArticle: 'Password Reset and Account Recovery',
      confidence: 89
    }
  ],
  'Other': [
    {
      text: 'Thank you for contacting CloudCRM support! I\'m here to help. Could you please provide more details about your inquiry so I can assist you better? Feel free to include any relevant information such as error messages, screenshots, or steps you\'ve already tried.',
      kbArticle: null,
      confidence: 75
    },
    {
      text: 'I\'d be happy to help you with your question. To ensure I provide the most accurate assistance, could you share a bit more context about what you\'re trying to accomplish in CloudCRM? This will help me point you to the right resources or solution.',
      kbArticle: null,
      confidence: 70
    }
  ],
  'default': [
    {
      text: 'Thank you for reaching out to CloudCRM Support! I\'m reviewing your request and will provide a detailed response shortly. In the meantime, you might find our Help Center useful for common questions and troubleshooting guides.',
      kbArticle: null,
      confidence: 70
    },
    {
      text: 'I appreciate you contacting us. I\'m looking into your inquiry now. While I investigate, please let me know if there are any additional details you\'d like to share that might help me resolve this faster.',
      kbArticle: null,
      confidence: 65
    }
  ]
}

export const mockSentimentAnalysis = (text) => {
  const angryKeywords = ['frustrated', 'angry', 'terrible', 'awful', 'worst', 'hate', 'ridiculous', 'unacceptable']
  const positiveKeywords = ['thanks', 'great', 'love', 'excellent', 'amazing', 'helpful', 'appreciate', 'wonderful']
  const urgentKeywords = ['urgent', 'immediately', 'asap', 'critical', 'emergency', 'now', 'right away']
  
  const lowerText = text.toLowerCase()
  
  let sentiment = 'Neutral'
  let priority = 'Medium'
  
  if (angryKeywords.some(word => lowerText.includes(word))) {
    sentiment = 'Angry'
    priority = 'High'
  } else if (positiveKeywords.some(word => lowerText.includes(word))) {
    sentiment = 'Positive'
    priority = 'Low'
  }
  
  if (urgentKeywords.some(word => lowerText.includes(word))) {
    priority = 'High'
  }
  
  return { sentiment, priority }
}

export const mockCategoryClassification = (text) => {
  const lowerText = text.toLowerCase()
  
  if (lowerText.includes('billing') || lowerText.includes('charge') || lowerText.includes('payment') || 
      lowerText.includes('refund') || lowerText.includes('subscription') || lowerText.includes('upgrade') ||
      lowerText.includes('invoice') || lowerText.includes('price')) {
    return 'Billing'
  }
  
  if (lowerText.includes('login') || lowerText.includes('password') || lowerText.includes('access') ||
      lowerText.includes('locked out') || lowerText.includes('sign in') || lowerText.includes('account')) {
    return 'Account Access'
  }
  
  if (lowerText.includes('bug') || lowerText.includes('error') || lowerText.includes('not working') ||
      lowerText.includes('broken') || lowerText.includes('crash') || lowerText.includes('loading')) {
    return 'Bug Report'
  }
  
  if (lowerText.includes('how') || lowerText.includes('where') || lowerText.includes('can i') ||
      lowerText.includes('feature') || lowerText.includes('help') || lowerText.includes('guide')) {
    return 'Feature Question'
  }
  
  return 'Other'
}

export const mockTicketSummary = (ticket) => {
  return {
    summary: `Customer ${ticket.customerName} reported an issue regarding ${ticket.category.toLowerCase()}. The ticket was created on ${new Date(ticket.createdAt).toLocaleDateString()} with ${ticket.priority} priority.`,
    keyPoints: [
      `Category: ${ticket.category}`,
      `Sentiment: ${ticket.sentiment}`,
      `Messages exchanged: ${ticket.messages.length}`,
      `Current status: ${ticket.status}`
    ],
    suggestedAction: ticket.status === 'Open' 
      ? 'Review and respond to customer inquiry'
      : ticket.status === 'In Progress'
      ? 'Follow up with customer or escalate if needed'
      : 'Ticket has been resolved'
  }
}

export default mockAISuggestions