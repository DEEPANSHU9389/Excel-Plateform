import Analysis from '../models/Analysis.js';

export const getUserHistory = async (req, res) => {
  const history = await Analysis.find({ 'file.user': req.user._id })
    .populate({ path: 'file', select: 'fileName createdAt' })
    .sort('-createdAt');
  res.json(history);
};
