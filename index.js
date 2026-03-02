const students = [
 { id: 1, name: "Олег", age: 19, course: 2, averageGrade: 88, city: "Львів" },
 { id: 2, name: "Марія", age: 20, course: 3, averageGrade: 95, city: "Київ" },
 { id: 3, name: "Іван", age: 18, course: 1, averageGrade: 76, city: "Харків" },
 { id: 4, name: "Софія", age: 21, course: 4, averageGrade: 91, city: "Одеса" },
 { id: 5, name: "Андрій", age: 19, course: 2, averageGrade: 84, city: "Дніпро" },
 { id: 6, name: "Катерина", age: 22, course: 4, averageGrade: 98, city: "Львів" }
];
// 1
const aver =students.reduce((acc,student) => acc+ student.averageGrade, 0) 
console.log(aver / students.length)
// 2
const razom = students.reduce((acc,student) => acc +student.age,0)
console.log(razom)
// 3
const fin = students.reduce((acc, student) =>{
  acc[student.city]= (acc[student.city] || 0)+ 1
  return acc
})
console.log(fin)
// 4
const sip =[...students].sort((a, b) => a.averageGrade -b.averageGrade) // ...розкриває
console.log(sip)
// 5
const flip =[...students].sort((a, b) => b.averageGrade -a.averageGrade)
console.log(flip)
// 6
const sortedByAge =[...students].sort((a, b) => a.age - b.age)
console.log(sortedByAge)