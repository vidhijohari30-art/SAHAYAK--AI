import mongoose from 'mongoose';

const escalationSchema = new mongoose.Schema(
  {
    request: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AssistanceRequest',
      default: null
    },
    requestIdCode: {
      type: String,
      default: '',
      index: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true
    },
    escalationReason: {
      type: String,
      required: [true, 'Escalation reason is required'],
      trim: true
    },
    urgencyLevel: {
      type: String,
      enum: ['Emergency', 'High', 'Medium', 'Low'],
      default: 'High',
      index: true
    },
    escalationStatus: {
      type: String,
      enum: ['Open', 'Under Review', 'Assigned', 'Resolved'],
      default: 'Open',
      index: true
    },
    assignedAdmin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    callbackPhone: {
      type: String,
      trim: true,
      default: ''
    },
    preferredLanguage: {
      type: String,
      trim: true,
      default: 'English'
    },
    adminNotes: {
      type: String,
      trim: true,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Escalation', escalationSchema);
