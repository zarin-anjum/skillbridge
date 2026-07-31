import mongoose from 'mongoose'

const applicationSchema = new mongoose.Schema(
  {
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    status: {
      type: String,
      enum: ['pending', 'shortlisted', 'accepted', 'rejected'],
      default: 'pending',
    },

    // Skill gap snapshot at time of application
    matchScore: { type: Number },
    missingSkills: { type: [String], default: [] },

    feedback: { type: String }, // optional rejection/acceptance note from company
  },
  { timestamps: true }
)

// One application per student per job
applicationSchema.index({ jobId: 1, studentId: 1 }, { unique: true })

const Application = mongoose.model('Application', applicationSchema)
export default Application