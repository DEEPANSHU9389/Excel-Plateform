import FileRecord from '../models/FileRecord.js';
import parseExcel from '../utils/parseExcel.js';

export const uploadExcelFile = async (req, res) => {
  const { buffer, originalname } = req.file;
  const rows = await parseExcel(buffer);
  const record = await FileRecord.create({
    user: req.user._id,
    fileName: originalname,
    data: rows
  });
  res.status(201).json({
    fileId: record._id,
    columns: Object.keys(rows[0] || {})
  });
};
