export function calculateAverage(data) {
  if (!data.length) return 0;
  const total = data.reduce((sum, student) => sum + student.score, 0);
  return total / data.length;
}
