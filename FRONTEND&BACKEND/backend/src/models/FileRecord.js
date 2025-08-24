import mongoose from 'mongoose';

const fileRecordSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  data:     { type: Array, required: true }
}, { timestamps: true });

export default mongoose.model('FileRecord', fileRecordSchema);
