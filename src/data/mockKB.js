export const mockKBArticles = [
  {
    id: 'KB-001',
    title: 'Pro Plan Feature Activation Delay',
    excerpt: 'After upgrading to Pro plan, features may take up to 15 minutes to activate. Log out and log back in to refresh your session.',
    category: 'Billing',
    tags: ['billing', 'upgrade', 'pro plan', 'features'],
    content: 'When you upgrade to the Pro plan, our system needs to sync your new subscription status with our feature management system. This process typically takes 5-15 minutes. To ensure you have access to all Pro features: 1) Log out of your account 2) Wait 15 minutes 3) Log back in 4) Clear your browser cache if needed.'
  },
  {
    id: 'KB-002',
    title: 'How Billing Upgrades Sync with Account Permissions',
    excerpt: 'Understanding the billing webhook system and how subscription changes reflect in your account.',
    category: 'Billing',
    tags: ['billing', 'permissions', 'sync', 'webhook'],
    content: 'CloudCRM uses a webhook-based system to sync billing changes with account permissions. When you upgrade or downgrade your plan, our payment processor sends a webhook to our servers. This webhook triggers an update to your account permissions. In rare cases, webhook delivery may be delayed, causing a temporary mismatch between your billing status and feature access.'
  },
  {
    id: 'KB-003',
    title: 'Troubleshooting Dashboard Loading Issues',
    excerpt: 'Steps to resolve blank dashboard or slow loading times in CloudCRM.',
    category: 'Bug Report',
    tags: ['dashboard', 'loading', 'troubleshoot', 'performance'],
    content: 'If your dashboard is not loading properly: 1) Clear browser cache and cookies 2) Try a different browser 3) Disable browser extensions 4) Check your internet connection 5) Try incognito/private mode. If the issue persists, our technical team may need to investigate server-side issues.'
  },
  {
    id: 'KB-004',
    title: 'Exporting Leads and Contacts to CSV',
    excerpt: 'Step-by-step guide to export your CRM data in CSV format.',
    category: 'Feature Question',
    tags: ['export', 'csv', 'leads', 'contacts', 'data'],
    content: 'To export your leads or contacts: 1) Navigate to Leads or Contacts section 2) Use filters to select specific records (or select all) 3) Click the "Export" button in the top toolbar 4) Choose "CSV" as the format 5) Select which fields to include 6) Click "Download". Your CSV file will be generated and downloaded automatically.'
  },
  {
    id: 'KB-005',
    title: 'Password Reset and Account Recovery',
    excerpt: 'How to reset your password and recover access to your CloudCRM account.',
    category: 'Account Access',
    tags: ['password', 'reset', 'account', 'recovery', 'login'],
    content: 'To reset your password: 1) Click "Forgot Password" on the login page 2) Enter your registered email address 3) Check your inbox for the reset link (check spam folder too) 4) Click the link within 24 hours 5) Create a new strong password. If you don\'t receive the email, ensure you\'re using the correct email address associated with your account.'
  },
  {
    id: 'KB-006',
    title: 'Understanding Subscription and Refund Policies',
    excerpt: 'Information about billing cycles, refunds, and subscription management.',
    category: 'Billing',
    tags: ['billing', 'refund', 'subscription', 'charges'],
    content: 'CloudCRM bills on a monthly or annual cycle depending on your chosen plan. Duplicate charges may occur due to: failed payment retries, plan changes mid-cycle, or payment processor errors. To request a refund: contact support with your transaction details. Refunds are typically processed within 5-7 business days.'
  },
  {
    id: 'KB-007',
    title: 'Setting Up Automation Workflows',
    excerpt: 'Guide to creating and managing automated workflows in CloudCRM Pro.',
    category: 'Feature Question',
    tags: ['automation', 'workflow', 'pro', 'features'],
    content: 'Automation workflows allow you to automate repetitive tasks. To create a workflow: 1) Go to Settings > Automations 2) Click "New Workflow" 3) Choose a trigger event 4) Add action steps 5) Set conditions and filters 6) Test and activate. Pro plan includes unlimited automations with advanced triggers and actions.'
  },
  {
    id: 'KB-008',
    title: 'Two-Factor Authentication Setup',
    excerpt: 'How to enable and manage 2FA for enhanced account security.',
    category: 'Account Access',
    tags: ['security', '2fa', 'authentication', 'login'],
    content: 'Two-factor authentication adds an extra layer of security. To enable 2FA: 1) Go to Settings > Security 2) Click "Enable 2FA" 3) Scan the QR code with your authenticator app 4) Enter the verification code 5) Save backup codes in a safe place. You\'ll need to enter a code from your authenticator app each time you log in.'
  }
]

export default mockKBArticles