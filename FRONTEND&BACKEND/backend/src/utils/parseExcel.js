import XLSX from 'xlsx';

const parseExcel = buffer => {
  const workbook = XLSX.read(buffer, { type: 'buffer' });
  const sheetName = workbook.SheetNames[0];
  const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
  return rows;
};

export default parseExcel;
