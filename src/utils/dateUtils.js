export const getDate = (minusDate) => {
  const d = new Date();
  d.setDate(d.getDate() - minusDate);
  return d.getTime();
};

export const formatDate = (d) => {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const date = new Date(d);
  return `${months[date.getMonth()]} ${date.getDate()}`;
};