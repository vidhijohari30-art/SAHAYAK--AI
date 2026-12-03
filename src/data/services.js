export const ASSISTANCE_CATEGORIES = [
  {
    id: 'medical',
    title: 'Medical Assistance',
    shortDescription:
      'Emergency care navigation, medicine support, clinic referrals, and patient transport guidance.',
    fullDescription:
      'Connect with community clinics, diagnostic support, essential medicine programs, and urgent care guidance tailored to your location.',
    icon: 'HeartPulse',
    accent: 'blue',
    typicalUrgency: 'Emergency / High',
    keywords: ['medical', 'doctor', 'hospital', 'medicine', 'fever', 'injury', 'health', 'ambulance', 'clinic', 'sick'],
    nextSteps: [
      'Seek immediate emergency care if symptoms are life-threatening.',
      'Browse local demo medical aid centers in the Support Directory.',
      'Submit an assistance request with your location for callback guidance.'
    ]
  },
  {
    id: 'food',
    title: 'Food and Basic Needs',
    shortDescription:
      'Community kitchens, ration kits, clean drinking water, and daily essential supplies.',
    fullDescription:
      'Locate nearby food banks, dry ration distribution drives, nutrition support for families, and essential hygiene kits.',
    icon: 'Utensils',
    accent: 'teal',
    typicalUrgency: 'High / Medium',
    keywords: ['food', 'hungry', 'ration', 'meal', 'water', 'groceries', 'eat', 'nutrition', 'kitchen'],
    nextSteps: [
      'Filter the Support Directory by Food and Basic Needs near your city.',
      'Check daily community kitchen timings in the demo directory.',
      'Submit a family ration request specifying household size.'
    ]
  },
  {
    id: 'education',
    title: 'Education Support',
    shortDescription:
      'School enrollment help, scholarship guidance, study materials, and digital learning access.',
    fullDescription:
      'Access scholarships, bridge schooling programs, textbooks, exam fee support, and mentorship resources for students.',
    icon: 'GraduationCap',
    accent: 'indigo',
    typicalUrgency: 'Low / Medium',
    keywords: ['school', 'education', 'study', 'scholarship', 'college', 'books', 'tuition', 'fees', 'student'],
    nextSteps: [
      'Explore Education Support organizations in the Support Directory.',
      'Prepare basic student details before submitting a scholarship inquiry.',
      'Track your application status anytime using your Request ID.'
    ]
  },
  {
    id: 'financial',
    title: 'Financial Assistance',
    shortDescription:
      'Micro-grants, livelihood aid, emergency bill relief, and welfare scheme navigation.',
    fullDescription:
      'Guidance on emergency financial aid, government welfare benefits, skill-training grants, and debt counseling.',
    icon: 'Wallet',
    accent: 'cyan',
    typicalUrgency: 'Medium / High',
    keywords: ['money', 'financial', 'loan', 'job', 'rent', 'debt', 'grant', 'income', 'salary', 'bill'],
    nextSteps: [
      'Describe your immediate expense need in the Assistance Request form.',
      'Explore livelihood and micro-aid demo organizations nearby.',
      'Review available public welfare documentation checklists.'
    ]
  },
  {
    id: 'women-safety',
    title: 'Women Safety',
    shortDescription:
      'Confidential crisis support, safe shelter referrals, legal aid guidance, and helpline access.',
    fullDescription:
      'Immediate confidential support for women facing domestic distress, workplace harassment, or unsafe situations, including legal and shelter referrals.',
    icon: 'ShieldCheck',
    accent: 'blue',
    typicalUrgency: 'Emergency / High',
    keywords: ['woman', 'women', 'safety', 'harassment', 'domestic', 'abuse', 'threat', 'safe', 'stalking'],
    nextSteps: [
      'If in immediate physical danger, contact local emergency authorities immediately.',
      'Use the "Talk to a Human" option for confidential demo support routing.',
      'Explore Women Safety crisis centers in the Support Directory.'
    ]
  },
  {
    id: 'child-protection',
    title: 'Child Protection',
    shortDescription:
      'Child welfare support, safe care referrals, nutrition aid, and rescue coordination.',
    fullDescription:
      'Protect vulnerable children through rapid welfare referrals, foster and shelter guidance, anti-child-labor support, and counseling.',
    icon: 'Baby',
    accent: 'teal',
    typicalUrgency: 'Emergency / High',
    keywords: ['child', 'kid', 'minor', 'orphan', 'baby', 'missing', 'youth', 'protection'],
    nextSteps: [
      'Mark urgency as Emergency if a child is in immediate harm or lost.',
      'Connect with Child Protection demo units in the Support Directory.',
      'Submit exact location details in the Assistance Request form.'
    ]
  },
  {
    id: 'mental-health',
    title: 'Mental Health Support',
    shortDescription:
      'Compassionate counseling, stress and crisis listening, and emotional wellbeing programs.',
    fullDescription:
      'Non-judgmental emotional support, grief counseling, anxiety and depression helplines, and community support groups.',
    icon: 'BrainHeart',
    accent: 'indigo',
    typicalUrgency: 'High / Medium',
    keywords: ['mental', 'stress', 'anxiety', 'depressed', 'lonely', 'counseling', 'panic', 'therapy', 'sad'],
    nextSteps: [
      'Use "Talk to a Human" to reach a simulated compassionate listener.',
      'Select your preferred language for comfortable communication.',
      'Browse Mental Health Support clinics in the Support Directory.'
    ]
  },
  {
    id: 'elderly-care',
    title: 'Elderly Care',
    shortDescription:
      'Home care assistance, mobility aids, senior wellness check-ins, and pension guidance.',
    fullDescription:
      'Dedicated support for senior citizens including medicine delivery, assisted living referrals, companionship, and pension documentation.',
    icon: 'HeartHandshake',
    accent: 'cyan',
    typicalUrgency: 'Medium / High',
    keywords: ['elderly', 'senior', 'old', 'grandfather', 'grandmother', 'pension', 'mobility', 'aged'],
    nextSteps: [
      'Identify whether medical, mobility, or daily care support is needed.',
      'View Elderly Care demo services near the senior citizen’s neighborhood.',
      'Submit a caregiver callback request in the Request Assistance form.'
    ]
  },
  {
    id: 'shelter',
    title: 'Shelter and Housing',
    shortDescription:
      'Temporary night shelters, transitional housing, rental relief, and safe accommodation.',
    fullDescription:
      'Find emergency beds, family-friendly transitional housing, eviction prevention advice, and winter/monsoon shelter networks.',
    icon: 'Home',
    accent: 'blue',
    typicalUrgency: 'High / Emergency',
    keywords: ['shelter', 'house', 'housing', 'homeless', 'eviction', 'roof', 'stay', 'room', 'accommodation'],
    nextSteps: [
      'Filter the Support Directory for Shelter and Housing options nearby.',
      'Specify number of adults/children when submitting a shelter request.',
      'Check 24/7 intake hours in the organization details view.'
    ]
  },
  {
    id: 'disaster-relief',
    title: 'Disaster Relief',
    shortDescription:
      'Flood, storm, and earthquake emergency coordination, rescue supplies, and rehabilitation.',
    fullDescription:
      'Rapid crisis information, relief camp locations, emergency supply kits, and post-disaster family reconnection support.',
    icon: 'CloudLightning',
    accent: 'teal',
    typicalUrgency: 'Emergency',
    keywords: ['disaster', 'flood', 'earthquake', 'fire', 'storm', 'cyclone', 'relief', 'rescue', 'emergency'],
    nextSteps: [
      'Move to safe higher ground or designated public shelters if safe to do so.',
      'Mark request urgency as Emergency and share exact landmark details.',
      'Explore Disaster Relief demo response hubs in the Directory.'
    ]
  }
];

export const LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'pa', label: 'Punjabi', nativeLabel: 'ਪੰਜਾਬੀ' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்' },
  { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు' }
];
