export const formatDate = (date, mask = 'YYYY-MM-DD') => {
  const d = new Date(date);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return mask.replace('YYYY', yyyy).replace('MM', mm).replace('DD', dd);
};
