export const mockTickets = [
  {
    id: 'TKT-001',
    subject: 'Cannot access automation features after upgrade',
    description: 'I upgraded to the Pro plan yesterday but I\'m still locked out of automation features. This is really frustrating.',
    category: 'Billing',
    priority: 'High',
    sentiment: 'Angry',
    status: 'Open',
    createdAt: '2024-01-15T10:30:00',
    customerName: 'John Smith',
    customerEmail: 'john.smith@company.com',
    messages: [
      {
        id: 1,
        sender: 'customer',
        text: 'I upgraded to the Pro plan yesterday but I\'m still locked out of automation features. This is really frustrating.',
        timestamp: '2024-01-15T10:30:00'
      }
    ]
  },
  {
    id: 'TKT-002',
    subject: 'Dashboard not loading properly',
    description: 'The main dashboard keeps showing a blank screen. Tried refreshing multiple times.',
    category: 'Bug Report',
    priority: 'Medium',
    sentiment: 'Neutral',
    status: 'In Progress',
    createdAt: '2024-01-14T14:20:00',
    customerName: 'Jane Doe',
    customerEmail: 'jane.doe@techcorp.com',
    messages: [
      {
        id: 1,
        sender: 'customer',
        text: 'The main dashboard keeps showing a blank screen. Tried refreshing multiple times.',
        timestamp: '2024-01-14T14:20:00'
      },
      {
        id: 2,
        sender: 'agent',
        text: 'Thank you for reporting this issue. Could you please try clearing your browser cache and cookies?',
        timestamp: '2024-01-14T15:00:00'
      }
    ]
  },
  {
    id: 'TKT-003',
    subject: 'How do I export leads to CSV?',
    description: 'I need to export my leads list to a CSV file for a presentation.',
    category: 'Feature Question',
    priority: 'Low',
    sentiment: 'Positive',
    status: 'Resolved',
    createdAt: '2024-01-13T09:15:00',
    customerName: 'Mike Wilson',
    customerEmail: 'mike.w@startup.io',
    messages: [
      {
        id: 1,
        sender: 'customer',
        text: 'I need to export my leads list to a CSV file for a presentation. Where can I find this option?',
        timestamp: '2024-01-13T09:15:00'
      },
      {
        id: 2,
        sender: 'agent',
        text: 'You can export leads by going to Leads > Select All > Click Export button in the top right > Choose CSV format.',
        timestamp: '2024-01-13T09:45:00'
      }
    ]
  },
  {
    id: 'TKT-004',
    subject: 'I was charged twice for my subscription',
    description: 'My credit card was charged twice this month for the same subscription. I need a refund for the duplicate charge.',
    category: 'Billing',
    priority: 'High',
    sentiment: 'Angry',
    status: 'Open',
    createdAt: '2024-01-15T08:00:00',
    customerName: 'Sarah Connor',
    customerEmail: 'sarah.c@enterprise.com',
    messages: [
      {
        id: 1,
        sender: 'customer',
        text: 'My credit card was charged twice this month for the same subscription. I need a refund for the duplicate charge immediately!',
        timestamp: '2024-01-15T08:00:00'
      }
    ]
  },
  {
    id: 'TKT-005',
    subject: 'Password reset not working',
    description: 'I clicked on forgot password but never received the reset email. Checked spam folder too.',
    category: 'Account Access',
    priority: 'Medium',
    sentiment: 'Frustrated',
    status: 'In Progress',
    createdAt: '2024-01-14T16:45:00',
    customerName: 'Tom Anderson',
    customerEmail: 'tom.a@business.net',
    messages: [
      {
        id: 1,
        sender: 'customer',
        text: 'I clicked on forgot password but never received the reset email. Checked spam folder too.',
        timestamp: '2024-01-14T16:45:00'
      }
    ]
  }
]

export default mockTickets