export const getRandomColor = (): string => {
  const colors = [
    "#c7d2fe",
    "#bfdbfe",
    "#a5f3fc",
    "#d1fae5",
    "#fef3c7",
    "#fce7f3",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};
