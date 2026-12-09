let student = {
    name: "Srinivas",
    age: 20,
    course: "CSE"
};

// Destructuring with new variable names
let { name: sn, age: sa, course: sc } = student;

console.log(sn);
console.log(sa);
console.log(sc);