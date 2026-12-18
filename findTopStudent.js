export function findTopStudent(data) {
  const maxScore = Math.max(...data.map(student => student.score))
  const top = data.find(student => student.score == maxScore)
  
  return top
 }
