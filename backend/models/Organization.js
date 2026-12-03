import mongoose from 'mongoose';

const organizationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Organization name is required'],
      trim: true,
      maxlength: 160
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    assistanceCategories: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one assistance category is required'
      }
    },
    servicesOffered: {
      type: [String],
      default: []
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      index: true
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
      index: true
    },
    contactNumber: {
      type: String,
      required: [true, 'Contact number is required'],
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    website: {
      type: String,
      trim: true
    },
    coordinates: {
      lat: { type: Number, default: null },
      lng: { type: Number, default: null }
    },
    languagesSupported: {
      type: [String],
      default: ['English', 'Hindi']
    },
    availability: {
      type: String,
      default: 'Mon–Sat, 9:00 AM – 6:00 PM'
    },
    verificationStatus: {
      type: String,
      enum: ['Pending', 'Demo', 'Verified', 'Rejected'],
      default: 'Pending',
      index: true
    },
    isDemo: {
      type: Boolean,
      default: false
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    verifiedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

organizationSchema.index({ name: 'text', description: 'text', city: 'text', state: 'text' });

export default mongoose.model('Organization', organizationSchema);
