import { GoogleGenAI, Type } from '@google/genai';
import { ASSISTANCE_CATEGORIES, URGENCY_LEVELS } from '../models/AssistanceRequest.js';

export class GeminiUnavailableError extends Error {
  constructor(message = 'Gemini AI service is currently unavailable.') {
    super(message);
    this.name = 'GeminiUnavailableError';
    this.statusCode = 503;
  }
}

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    detectedLanguage: { type: Type.STRING },
    intentCategory: { type: Type.STRING, enum: ASSISTANCE_CATEGORIES },
    urgencyLevel: { type: Type.STRING, enum: URGENCY_LEVELS },
    problemSummary: { type: Type.STRING },
    empatheticReply: { type: Type.STRING },
    recommendedNextSteps: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    recommendedSupportCategories: {
      type: Type.ARRAY,
      items: { type: Type.STRING, enum: ASSISTANCE_CATEGORIES }
    },
    needsHumanEscalation: { type: Type.BOOLEAN }
  },
  required: [
    'detectedLanguage',
    'intentCategory',
    'urgencyLevel',
    'problemSummary',
    'empatheticReply',
    'recommendedNextSteps',
    'recommendedSupportCategories',
    'needsHumanEscalation'
  ]
};

function sanitizeCategory(value) {
  if (ASSISTANCE_CATEGORIES.includes(value)) return value;
  const lower = String(value || '').toLowerCase();
  const matched = ASSISTANCE_CATEGORIES.find((c) => c.toLowerCase().includes(lower) || lower.includes(c.toLowerCase()));
  return matched || 'Medical Assistance';
}

function sanitizeUrgency(value) {
  if (URGENCY_LEVELS.includes(value)) return value;
  return 'Medium';
}

export async function analyzeWithGemini({ message, preferredLanguage = 'Auto', history = [] }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_google_gemini_api_key_here') {
    throw new GeminiUnavailableError(
      'Google Gemini API key is not configured on the server. Please set GEMINI_API_KEY in backend/.env.'
    );
  }

  const ai = new GoogleGenAI({ apiKey });
  const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

  const recentHistoryText = Array.isArray(history)
    ? history
        .slice(-6)
        .map((h) => `${h.sender === 'user' ? 'User' : 'Assistant'}: ${String(h.text || '').slice(0, 400)}`)
        .join('\n')
    : '';

  const systemInstruction = [
    'You are Sahayak AI, a compassionate multilingual social-support triage assistant.',
    'Understand informal and simple sentences in English, Hindi, Punjabi, Tamil, Bengali, Marathi, Telugu, or Hinglish/mixed scripts.',
    `Allowed intentCategory values: ${ASSISTANCE_CATEGORIES.join(', ')}.`,
    'Urgency levels: Emergency (immediate life/safety danger), High (serious prompt assistance needed), Medium (important non-life-threatening need), Low (general info).',
    'Respond empathetically in the user’s detected language (or preferredLanguage if requested).',
    'Never invent specific fake organization names or claim emergency services were contacted automatically.',
    'Return strictly valid JSON matching the schema.'
  ].join(' ');

  const userPrompt = [
    `Preferred language setting: ${preferredLanguage}`,
    recentHistoryText ? `Conversation context:\n${recentHistoryText}` : '',
    `Current user message: ${message}`
  ]
    .filter(Boolean)
    .join('\n\n');

  const timeoutMs = 15000;
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new GeminiUnavailableError('Gemini AI request timed out. Please try again.')), timeoutMs);
  });

  try {
    const response = await Promise.race([
      ai.models.generateContent({
        model: modelName,
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          temperature: 0.25
        }
      }),
      timeoutPromise
    ]);

    const rawText = response?.text;
    if (!rawText) {
      throw new GeminiUnavailableError('Gemini returned an empty response.');
    }

    const parsed = JSON.parse(rawText);

    const intentCategory = sanitizeCategory(parsed.intentCategory);
    const urgencyLevel = sanitizeUrgency(parsed.urgencyLevel);
    const recommendedSupportCategories = Array.isArray(parsed.recommendedSupportCategories)
      ? parsed.recommendedSupportCategories.map(sanitizeCategory).slice(0, 3)
      : [intentCategory];

    const recommendedNextSteps = Array.isArray(parsed.recommendedNextSteps)
      ? parsed.recommendedNextSteps.map((s) => String(s).trim()).filter(Boolean).slice(0, 5)
      : [];

    return {
      detectedLanguage: String(parsed.detectedLanguage || preferredLanguage || 'English').trim(),
      intentCategory,
      urgencyLevel,
      problemSummary: String(parsed.problemSummary || '').trim() || 'User assistance request analyzed.',
      empatheticReply: String(parsed.empatheticReply || '').trim(),
      recommendedNextSteps,
      recommendedSupportCategories: recommendedSupportCategories.length
        ? recommendedSupportCategories
        : [intentCategory],
      needsHumanEscalation: Boolean(parsed.needsHumanEscalation) || urgencyLevel === 'Emergency'
    };
  } catch (err) {
    if (err instanceof GeminiUnavailableError) throw err;
    console.error('Gemini API error:', err?.message || err);
    throw new GeminiUnavailableError(
      'Unable to reach Google Gemini AI right now. Please try again shortly or submit a formal assistance request.'
    );
  }
}
