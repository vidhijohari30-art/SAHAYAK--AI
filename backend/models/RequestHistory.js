import mongoose from 'mongoose';

const requestHistorySchema = new mongoose.Schema({
  request: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AssistanceRequest',
    required: true,
    index: true
  },
  requestIdCode: {
    type: String,
    required: true,
    index: true
  },
  previousStatus: {
    type: String,
    default: null
  },
  newStatus: {
    type: String,
    required: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  updatedByRole: {
    type: String,
    enum: ['system', 'user', 'admin'],
    default: 'system'
  },
  updateMessage: {
    type: String,
    required: true,
    trim: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('RequestHistory', requestHistorySchema);
