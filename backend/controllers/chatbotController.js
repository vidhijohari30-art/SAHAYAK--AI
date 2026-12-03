import { validationResult } from 'express-validator';
import Escalation from '../models/Escalation.js';
import { analyzeWithGemini, GeminiUnavailableError } from '../services/geminiService.js';
import { evaluateSafetyUrgency, mergeUrgency } from '../services/urgencyService.js';
import { recommendOrganizations } from '../services/recommendationService.js';

export const handleChatMessage = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    const { message, preferredLanguage = 'Auto', city = '', state = '', coordinates = null, history = [] } = req.body;

    // 1. Immediate deterministic safety triage (never delayed by external AI calls)
    const safety = evaluateSafetyUrgency({ text: message });

    let aiResult;
    try {
      aiResult = await analyzeWithGemini({ message, preferredLanguage, history });
    } catch (err) {
      if (err instanceof GeminiUnavailableError) {
        let escalationRecord = null;
        if (safety.isImmediateEmergency) {
          escalationRecord = await Escalation.create({
            userId: req.user?._id || null,
            escalationReason: `Immediate safety rule triggered during chat while AI unavailable: "${String(message).slice(0, 140)}"`,
            urgencyLevel: 'Emergency',
            escalationStatus: 'Open',
            preferredLanguage: preferredLanguage === 'Auto' ? 'English' : preferredLanguage
          });
        }

        return res.status(503).json({
          geminiUnavailable: true,
          message: err.message,
          safetyAlert: safety.isImmediateEmergency
            ? {
                urgencyLevel: 'Emergency',
                emergencyGuidance: safety.emergencyGuidance,
                emergencyContacts: safety.emergencyContacts,
                escalationId: escalationRecord?._id || null
              }
            : null
        });
      }
      throw err;
    }

    // 2. Merge deterministic safety rules + Gemini classification
    const finalUrgency = mergeUrgency(safety.ruleUrgency, aiResult.urgencyLevel);
    const isEmergency = finalUrgency === 'Emergency' || safety.isImmediateEmergency;
    const needsHumanEscalation = Boolean(aiResult.needsHumanEscalation) || isEmergency;

    // 3. Match recommended organizations from MongoDB
    const recommendedOrgs = await recommendOrganizations({
      categories: aiResult.recommendedSupportCategories,
      city,
      state,
      lat: coordinates?.lat ?? null,
      lng: coordinates?.lng ?? null,
      limit: 4
    });

    // 4. Create Escalation record automatically on Emergency
    let escalation = null;
    if (isEmergency) {
      escalation = await Escalation.create({
        userId: req.user?._id || null,
        escalationReason: `AI/Safety emergency triage in chat (${aiResult.intentCategory}): ${aiResult.problemSummary}`,
        urgencyLevel: 'Emergency',
        escalationStatus: 'Open',
        preferredLanguage: aiResult.detectedLanguage || preferredLanguage
      });
    }

    return res.json({
      source: 'gemini',
      detectedLanguage: aiResult.detectedLanguage,
      intentCategory: aiResult.intentCategory,
      urgencyLevel: finalUrgency,
      problemSummary: aiResult.problemSummary,
      empatheticReply: aiResult.empatheticReply,
      recommendedNextSteps: aiResult.recommendedNextSteps,
      recommendedSupportCategories: aiResult.recommendedSupportCategories,
      needsHumanEscalation,
      recommendedOrganizations: recommendedOrgs,
      emergencyGuidance: isEmergency ? safety.emergencyGuidance : [],
      emergencyContacts: isEmergency ? safety.emergencyContacts : null,
      escalationId: escalation?._id || null
    });
  } catch (err) {
    next(err);
  }
};
