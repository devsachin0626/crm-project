export const getToday = () => {
  return new Date().toISOString().slice(0, 10);
};

export const isToday = (date) => {
  return date === getToday();
};

export const isPast = (date) => {
  return date < getToday();
};