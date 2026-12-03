import { ASSISTANCE_CATEGORIES } from './services';

export const CHATBOT_LANGUAGES = [
  {
    code: 'en',
    name: 'English',
    welcome:
      'Hello! I am the Sahayak AI Demo Assistant. Tell me what kind of help you or someone you know needs, and I will simulate category matching, urgency detection, and next steps.',
    placeholder: 'Describe your situation (e.g., "Need urgent medical help for fever" or "Looking for food support")...',
    suggestions: [
      'My grandmother has high fever and needs urgent medical care',
      'I lost my job and need temporary food and housing support',
      'I need confidential women safety guidance right now',
      'Looking for school books and scholarship help for my child'
    ]
  },
  {
    code: 'hi',
    name: 'Hindi (हिन्दी)',
    welcome:
      'नमस्ते! मैं सहायक AI डेमो असिस्टेंट हूँ। अपनी समस्या बताएं — यह फ्रंटएंड डेमो आपके लिए सहायता श्रेणी, तात्कालिकता स्तर और अगले कदम सुझाएगा।',
    placeholder: 'अपनी समस्या लिखें (जैसे: "बुखार के लिए डॉक्टर की मदद चाहिए" या "राशन सहायता")...',
    suggestions: [
      'मेरी दादी को तेज बुखार है और तुरंत डॉक्टर की मदद चाहिए',
      'मुझे परिवार के लिए भोजन और राशन सहायता की आवश्यकता है',
      'बच्चों की पढ़ाई और छात्रवृत्ति के लिए मदद चाहिए',
      'मानसिक तनाव और परामर्श के लिए बात करनी है'
    ]
  },
  {
    code: 'ta',
    name: 'Tamil (தமிழ்)',
    welcome:
      'வணக்கம்! நான் சஹாயக் AI டெமோ உதவியாளர். உங்கள் தேவையைப் பகிருங்கள் — இந்த டெமோ உதவிப் பிரிவு மற்றும் அவசர நிலையைக் காட்டும்.',
    placeholder: 'உங்கள் தேவையை இங்கே எழுதவும்...',
    suggestions: [
      'அவசர மருத்துவ உதவி மற்றும் மருந்து தேவைப்படுகிறது',
      'குடும்பத்திற்கு உணவு மற்றும் தங்குமிடம் தேவை',
      'பள்ளி கல்வி உதவித்தொகை தகவல் வேண்டும்',
      'மூத்த குடிமக்கள் பராமரிப்பு உதவி தேவை'
    ]
  },
  {
    code: 'bn',
    name: 'Bengali (বাংলা)',
    welcome:
      'নমস্কার! আমি সহায়ক AI ডেমো অ্যাসিস্ট্যান্ট। আপনার সমস্যা জানান—এই ফ্রন্টএন্ড ডেমো আপনাকে সঠিক সহায়তা বিভাগ ও পরবর্তী পদক্ষেপ দেখাবে।',
    placeholder: 'আপনার সমস্যার কথা লিখুন...',
    suggestions: [
      'জরুরি চিকিৎসা সহায়তা ও ওষুধের প্রয়োজন',
      'পরিবারের জন্য খাদ্য ও আশ্রয়ের সহায়তা চাই',
      'শিশু সুরক্ষা ও শিক্ষার জন্য সাহায্য দরকার',
      'মানসিক চাপ কমাতে পরামর্শ চাই'
    ]
  },
  {
    code: 'mr',
    name: 'Marathi (मराठी)',
    welcome:
      'नमस्कार! मी सहायक AI डेमो सहाय्यक आहे. तुमची अडचण सांगा — हा फ्रंटएंड डेमो योग्य मदत श्रेणी आणि पुढील पावले सुचवेल.',
    placeholder: 'तुमची समस्या येथे लिहा...',
    suggestions: [
      'तातडीची वैद्यकीय मदत आणि औषधे हवी आहेत',
      'कुटुंबासाठी अन्न आणि निवारा मदत हवी आहे',
      'ज्येष्ठ नागरिकांसाठी घरगुती काळजी हवी आहे',
      'शिक्षणासाठी शिष्यवृत्ती मार्गदर्शन हवे आहे'
    ]
  },
  {
    code: 'te',
    name: 'Telugu (తెలుగు)',
    welcome:
      'నమస్కారం! నేను సహాయక్ AI డెమో అసిస్టెంట్. మీ సమస్యను చెప్పండి — ఈ ఫ్రంటెండ్ డెమో సరైన సహాయ విభాగం మరియు తదుపరి చర్యలను చూపిస్తుంది.',
    placeholder: 'మీ సమస్యను ఇక్కడ వివరించండి...',
    suggestions: [
      'తక్షణ వైద్య సహాయం మరియు మందులు అవసరం',
      'కుటుంబానికి ఆహారం మరియు ఆశ్రయం కావాలి',
      'విద్యార్థులకు స్కాలర్‌షిప్ సహాయం కావాలి',
      'మానసిక ఆరోగ్య కౌన్సెలింగ్ కావాలి'
    ]
  }
];

const EXTRA_KEYWORDS = {
  medical: ['बुखार', 'डॉक्टर', 'अस्पताल', 'दवा', 'मरीज', 'மருத்துவ', 'चिकित्सा', 'वैद्यकीय', 'వైద్య', 'pain', 'bleeding', 'breathing'],
  food: ['भोजन', 'राशन', 'भूख', 'खाना', 'உணவு', 'খাদ্য', 'अन्न', 'ఆహారం'],
  education: ['पढ़ाई', 'छात्रवृत्ति', 'स्कूल', 'கல்வி', 'শিক্ষা', 'शिक्षण', 'స్కాలర్'],
  'women-safety': ['महिला', 'सुरक्षा', 'हिंसा', 'பெண்', 'নারী'],
  'child-protection': ['बच्चा', 'শিশু', 'குழந்தை'],
  'mental-health': ['तनाव', 'मानसिक', 'परामर्श', 'மன', 'মানসিক', 'మానసిక'],
  'elderly-care': ['दादी', 'दादा', 'बुजुर्ग', 'மூத்த', 'ज्येष्ठ'],
  shelter: ['आवास', 'घर', 'தங்குமிடம்', 'আশ্রয়', 'निवारा', 'ఆశ్రయం'],
  'disaster-relief': ['बाढ़', 'भूकंप', 'तूफान', 'flood', 'cyclone']
};

const EMERGENCY_TERMS = [
  'urgent', 'emergency', 'immediately', 'right now', 'danger', 'bleeding', 'unconscious',
  'suicide', 'attack', 'flood', 'fire', 'missing', 'तुरंत', 'तातडीची', 'அவசர', 'জরুরি', 'తక్షణ'
];

const HIGH_TERMS = [
  'high fever', 'lost my job', 'evicted', 'no food', 'harassment', 'hungry', 'shelter',
  'sick', 'तेज बुखार', 'pain', 'crisis'
];

const LOW_TERMS = [
  'scholarship', 'information', 'books', 'future', 'guidance', 'details', 'learn', 'छात्रवृत्ति'
];

const LANGUAGE_GREETING_NOTES = {
  en: 'Based on your message, here is a simulated frontend assessment:',
  hi: 'आपके संदेश के आधार पर यह एक सिम्युलेटेड फ्रंटएंड विश्लेषण है:',
  ta: 'உங்கள் செய்தியின் அடிப்படையில் இது ஒரு டெமோ பகுப்பாய்வு:',
  bn: 'আপনার বার্তার উপর ভিত্তি করে এটি একটি ডেমো ফ্রন্টএন্ড বিশ্লেষণ:',
  mr: 'तुमच्या संदेशावर आधारित हा एक सिम्युलेटेड डेमो निष्कर्ष आहे:',
  te: 'మీ సందేశం ఆధారంగా ఇది ఒక డెమో ఫ్రంటెండ్ విశ్లేషణ:'
};

export function generateDemoBotReply(userText, languageCode = 'en') {
  const normalized = userText.toLowerCase();

  let matchedCategory = ASSISTANCE_CATEGORIES[0];
  let bestScore = 0;

  for (const cat of ASSISTANCE_CATEGORIES) {
    let score = 0;
    for (const kw of cat.keywords) {
      if (normalized.includes(kw)) score += 2;
    }
    const extras = EXTRA_KEYWORDS[cat.id] || [];
    for (const kw of extras) {
      if (normalized.includes(kw.toLowerCase())) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      matchedCategory = cat;
    }
  }

  // Fallback if no keywords matched
  if (bestScore === 0) {
    matchedCategory = ASSISTANCE_CATEGORIES.find((c) => c.id === 'financial') || ASSISTANCE_CATEGORIES[0];
  }

  let urgency = 'Medium';
  if (EMERGENCY_TERMS.some((t) => normalized.includes(t))) {
    urgency = 'Emergency';
  } else if (HIGH_TERMS.some((t) => normalized.includes(t))) {
    urgency = 'High';
  } else if (LOW_TERMS.some((t) => normalized.includes(t))) {
    urgency = 'Low';
  } else if (matchedCategory.id === 'women-safety' || matchedCategory.id === 'disaster-relief') {
    urgency = 'High';
  }

  const summary =
    bestScore > 0
      ? `Detected need related to ${matchedCategory.title} based on your description.`
      : `General support inquiry detected. Routing to ${matchedCategory.title} & multi-service guidance.`;

  return {
    id: `msg-${Date.now()}`,
    sender: 'ai',
    isDemoAnalysis: true,
    intro: LANGUAGE_GREETING_NOTES[languageCode] || LANGUAGE_GREETING_NOTES.en,
    problemSummary: summary,
    category: matchedCategory.title,
    categoryId: matchedCategory.id,
    urgency,
    nextSteps: matchedCategory.nextSteps,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
}
