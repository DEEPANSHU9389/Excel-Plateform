import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
  file:       { type: mongoose.Schema.Types.ObjectId, ref: 'FileRecord', required: true },
  summary:    { type: String, required: true },
  insights:   { type: mongoose.Schema.Types.Mixed },
  generatedAt:{ type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Analysis', analysisSchema);
