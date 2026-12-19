const students = [
{
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
},
{
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
},
{
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
},
{
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
},
{
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
},
{
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
},
];
console.log(" 1.Display all student records")
console.log(students)

console.log(" 2.Student name,email and course")
const studentDetails=students.map(student => {
    return{
        name:student.name,
        email:student.email,
        course : student.course
    }
})
console.log(studentDetails)

console.log(" 3.MERN Stack course student")
const mernstudent=students.filter(student =>
    student.course === "MERN Stack"
)
console.log(mernstudent)

console.log(" 4.students who have scored more than 75 marks ")
const mark=students.filter(student=>
    student.marks > 75
)
console.log(mark)

console.log(" 5.Student whose ID is 3")
const findId=students.find(student =>
    student.id ===3
)
console.log(findId)

console.log(" 6.Sort the student")
students.sort((a,b)=>b.marks-a.marks)
console.log(students)

console.log("7. Names of all students in uppercase")
const studentName=students.map(student=>
    student.name.toUpperCase()
)
console.log(studentName)