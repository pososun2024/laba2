import { calculateAverage } from './calculateAverage.js'
import { findTopStudent } from './findTopStudent.js'
import { addLetterGrade } from './addLetterGrade.js'

const grades = [
  { name: "Макар", score: 85 },
  { name: "Денис", score: 92 },
  { name: "Анна", score: 78 },
  { name: "Даша", score: 88 },
  { name: "Студент_X", score: 45 }
];

const avg = calculateAverage(grades)
const abc = findTopStudent(grades)
const adf = addLetterGrade(grades)
console.log("Средний балл", avg)
console.log("Наивысший балл", abc)
console.log("Оценка", adf)
