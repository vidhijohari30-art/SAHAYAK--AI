import mongoose from 'mongoose';

export const ASSISTANCE_CATEGORIES = [
  'Medical Assistance',
  'Food and Basic Needs',
  'Education Support',
  'Financial Assistance',
  'Women Safety',
  'Child Protection',
  'Mental Health Support',
  'Elderly Care',
  'Shelter and Housing',
  'Disaster Relief'
];

export const REQUEST_STATUSES = [
  'Submitted',
  'Under Review',
  'Assigned',
  'In Progress',
  'Resolved'
];

export const URGENCY_LEVELS = ['Emergency', 'High', 'Medium', 'Low'];

const assistanceRequestSchema = new mongoose.Schema(
  {
    requestId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    trackingToken: {
      type: String,
      required: true,
      select: false
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true
    },
    name: {
      type: String,
      required: [true, 'Applicant name is required'],
      trim: true
    },
    contactInfo: {
      email: {
        type: String,
        required: [true, 'Contact email is required'],
        trim: true,
        lowercase: true
      },
      phoneNumber: {
        type: String,
        required: [true, 'Contact phone number is required'],
        trim: true
      }
    },
    assistanceCategory: {
      type: String,
      required: [true, 'Assistance category is required'],
      enum: ASSISTANCE_CATEGORIES,
      index: true
    },
    problemDescription: {
      type: String,
      required: [true, 'Problem description is required'],
      trim: true,
      minlength: 10
    },
    location: {
      city: { type: String, required: true, trim: true },
      state: { type: String, default: '', trim: true },
      addressText: { type: String, default: '', trim: true },
      coordinates: {
        lat: { type: Number, default: null },
        lng: { type: Number, default: null }
      }
    },
    preferredLanguage: {
      type: String,
      default: 'English',
      trim: true
    },
    urgencyLevel: {
      type: String,
      enum: URGENCY_LEVELS,
      default: 'Medium',
      index: true
    },
    status: {
      type: String,
      enum: REQUEST_STATUSES,
      default: 'Submitted',
      index: true
    },
    assignedOrganization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      default: null
    },
    recommendedOrganizations: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Organization'
      }
    ]
  },
  {
    timestamps: true
  }
);

export default mongoose.model('AssistanceRequest', assistanceRequestSchema);
