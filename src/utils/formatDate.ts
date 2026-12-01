interface formatDateProps {
  date: Date;
  flag: 'store' | 'user';
}

export function formatDate({ date, flag }: formatDateProps) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  if (flag === 'store') return `${year}-${month}-${day}`;
  return `${day}.${month}.${year}`;
}
