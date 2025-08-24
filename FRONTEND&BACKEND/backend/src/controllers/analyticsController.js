import Analysis from '../models/Analysis.js';
import FileRecord from '../models/FileRecord.js';
import generateInsights from '../utils/generateInsights.js';

export const runAnalysis = async (req, res) => {
  const file = await FileRecord.findById(req.params.fileId);
  if (!file) return res.status(404).json({ message: 'File not found' });

  const insights = await generateInsights(file.data);
  const analysis = await Analysis.create({
    file: file._id,
    summary: insights.summary,
    insights: insights.details
  });

  res.json({ analysisId: analysis._id, ...insights });
};
