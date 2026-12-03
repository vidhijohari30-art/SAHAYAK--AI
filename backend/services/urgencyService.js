const URGENCY_RANK = {
  Low: 1,
  Medium: 2,
  High: 3,
  Emergency: 4
};

const EMERGENCY_KEYWORDS = [
  // English
  'chest pain', 'heart attack', 'not breathing', 'difficulty breathing', 'unconscious',
  'severe bleeding', 'bleeding heavily', 'suicide', 'kill myself', 'self harm', 'self-harm',
  'overdose', 'stroke', 'seizure', 'choking', 'anaphylaxis', 'electric shock', 'burn',
  'domestic violence', 'physical assault', 'being attacked', 'stalker outside', 'kidnap',
  'missing child', 'child abuse', 'rape', 'fire', 'trapped', 'building collapse',
  'flood water', 'drowning', 'life threatening', 'life-threatening', 'emergency now',
  // Hindi
  'सांस नहीं', 'बेहोश', 'खून बह', 'दिल का दौरा', 'आग लग', 'आत्महत्या', 'जान को खतरा', 'बच्चा गुम',
  // Punjabi
  'ਸਾਹ ਨਹੀਂ', 'ਬੇਹੋਸ਼', 'ਖੂਨ ਵਗ', 'ਦਿਲ ਦਾ ਦੌਰਾ', 'ਅੱਗ ਲੱਗ', 'ਖੁਦਕੁਸ਼ੀ', 'ਜਾਨ ਨੂੰ ਖਤਰਾ',
  // Regional indicators
  'அவசர', 'জরুরি', 'तातडीची', 'తక్షణ'
];

const HIGH_KEYWORDS = [
  'high fever', 'urgent', 'immediately', 'evicted', 'no food', 'starving', 'homeless tonight',
  'harassment', 'threatened', 'injured', 'fracture', 'broken bone', 'medicine ran out',
  'तेज बुखार', 'तुरंत मदद', 'ਭੁੱਖੇ', 'ਤੇਜ਼ ਬੁਖਾਰ'
];

const LOW_KEYWORDS = [
  'scholarship', 'information', 'details', 'apply for', 'textbooks', 'document checklist',
  'how does', 'learn about', 'pension form', 'छात्रवृत्ति', 'ਜਾਣਕਾਰੀ'
];

export function getConfigurableEmergencyContacts() {
  return {
    disclaimer:
      'Sahayak AI cannot automatically call or dispatch emergency services. Please contact official helplines directly if anyone is in immediate danger.',
    contacts: [
      {
        label: 'National Emergency Number (India)',
        number: process.env.EMERGENCY_HELPLINE_IN || '112'
      },
      {
        label: 'Ambulance / Medical Emergency',
        number: process.env.AMBULANCE_HELPLINE_IN || '108'
      },
      {
        label: 'Women Helpline',
        number: process.env.WOMEN_HELPLINE_IN || '1091'
      },
      {
        label: 'Childline Helpline',
        number: process.env.CHILD_HELPLINE_IN || '1098'
      }
    ]
  };
}

export function evaluateSafetyUrgency({ text = '', category = '' } = {}) {
  const normalized = `${text} ${category}`.toLowerCase();

  const matchedEmergency = EMERGENCY_KEYWORDS.some((kw) => normalized.includes(kw.toLowerCase()));
  if (matchedEmergency) {
    return {
      isImmediateEmergency: true,
      ruleUrgency: 'Emergency',
      emergencyGuidance: [
        `If there is immediate danger, call ${process.env.EMERGENCY_HELPLINE_IN || '112'} (or ${process.env.AMBULANCE_HELPLINE_IN || '108'} for ambulance) right away.`,
        'Move to a safe location and stay with a trusted person if possible.',
        'Sahayak AI has flagged this as an Emergency priority and logged an escalation record for admin review.'
      ],
      emergencyContacts: getConfigurableEmergencyContacts()
    };
  }

  const matchedHigh = HIGH_KEYWORDS.some((kw) => normalized.includes(kw.toLowerCase()));
  if (matchedHigh || category === 'Disaster Relief' || category === 'Women Safety' || category === 'Child Protection') {
    return {
      isImmediateEmergency: false,
      ruleUrgency: 'High',
      emergencyGuidance: [],
      emergencyContacts: null
    };
  }

  const matchedLow = LOW_KEYWORDS.some((kw) => normalized.includes(kw.toLowerCase()));
  if (matchedLow) {
    return {
      isImmediateEmergency: false,
      ruleUrgency: 'Low',
      emergencyGuidance: [],
      emergencyContacts: null
    };
  }

  return {
    isImmediateEmergency: false,
    ruleUrgency: 'Medium',
    emergencyGuidance: [],
    emergencyContacts: null
  };
}

export function mergeUrgency(ruleUrgency = 'Medium', aiUrgency = 'Medium') {
  const rRank = URGENCY_RANK[ruleUrgency] || 2;
  const aRank = URGENCY_RANK[aiUrgency] || 2;
  return rRank >= aRank ? ruleUrgency : aiUrgency;
}
