export const REQUEST_STATUS_STEPS = [
  'Submitted',
  'Under Review',
  'Assigned',
  'In Progress',
  'Resolved'
];

export const INITIAL_DEMO_REQUESTS = [
  {
    id: 'SAH-2026-1042',
    fullName: 'Aarav Sharma (Demo)',
    email: 'aarav.demo@example.com',
    phone: '+91 90000-11223',
    category: 'Medical Assistance',
    language: 'Hindi',
    location: 'New Delhi',
    description:
      'Need urgent outpatient consultation and essential blood pressure medicine support for an elderly family member.',
    urgency: 'High',
    status: 'In Progress',
    assignedOrg: 'Asha Kiran Community Clinic (Demo)',
    createdAt: '2026-12-01 09:30 AM',
    updatedAt: '2026-12-03 10:15 AM',
    timelineNote:
      'Demo volunteer coordinator has scheduled an intake call and shared clinic directions.'
  },
  {
    id: 'SAH-2026-1038',
    fullName: 'Meera Nair (Demo)',
    email: 'meera.demo@example.com',
    phone: '+91 90000-44556',
    category: 'Food and Basic Needs',
    language: 'English',
    location: 'Mumbai',
    description:
      'Requesting a two-week emergency dry ration kit for a family of four after temporary job loss.',
    urgency: 'Medium',
    status: 'Assigned',
    assignedOrg: 'Annapurna Shared Kitchen Network (Demo)',
    createdAt: '2026-12-01 02:45 PM',
    updatedAt: '2026-12-02 05:20 PM',
    timelineNote:
      'Assigned to local demo distribution hub for scheduled ration pickup.'
  },
  {
    id: 'SAH-2026-1025',
    fullName: 'Roshni Das (Demo)',
    email: 'roshni.demo@example.com',
    phone: '+91 90000-77889',
    category: 'Education Support',
    language: 'Bengali',
    location: 'Kolkata',
    description:
      'Looking for Class 10 textbook kits and scholarship application guidance for two students.',
    urgency: 'Low',
    status: 'Under Review',
    assignedOrg: 'Pending Demo Assignment',
    createdAt: '2026-11-30 11:10 AM',
    updatedAt: '2026-12-01 04:00 PM',
    timelineNote:
      'Demo triage team is verifying category details and matching with nearby trusts.'
  },
  {
    id: 'SAH-2026-1019',
    fullName: 'Karthik Rajan (Demo)',
    email: 'karthik.demo@example.com',
    phone: '+91 90000-99001',
    category: 'Shelter and Housing',
    language: 'Tamil',
    location: 'Chennai',
    description:
      'Seeking short-term safe night shelter after heavy coastal rain damaged ground-floor housing.',
    urgency: 'Emergency',
    status: 'Submitted',
    assignedOrg: 'Pending Demo Assignment',
    createdAt: '2026-12-03 08:20 AM',
    updatedAt: '2026-12-03 08:20 AM',
    timelineNote:
      'Demo request logged and queued for immediate urgency review.'
  },
  {
    id: 'SAH-2026-1007',
    fullName: 'Sunita Kulkarni (Demo)',
    email: 'sunita.demo@example.com',
    phone: '+91 90000-33221',
    category: 'Elderly Care',
    language: 'Marathi',
    location: 'Pune',
    description:
      'Requested wheelchair loan and weekly wellness check-in for an 81-year-old parent living alone.',
    urgency: 'Medium',
    status: 'Resolved',
    assignedOrg: 'Vriddha Sathi Senior Care (Demo)',
    createdAt: '2026-11-25 10:05 AM',
    updatedAt: '2026-11-29 06:40 PM',
    timelineNote:
      'Demo request marked resolved after mobility aid delivery simulation.'
  }
];
