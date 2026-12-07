const grades = [5, 3, 4, 5, 2, 5, 4];

const sum = grades.reduce((acc, grade) => acc + grade, 0);
const average = sum / grades.length;

const fivesCount = grades.filter((grade) => grade === 5).length;

console.log("Средняя оценка:", average.toFixed(2));
console.log("Количество пятёрок:", fivesCount);