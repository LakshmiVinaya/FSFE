function student() {
    let marks = 60;

    function displayMarks() {
        console.log("Marks:", marks);
    }

    function updateMarks() {
        console.log("Marks:", marks);
        marks = 95;
    }
   return {
        displayMarks,
        updateMarks
    };
}

let s = student();
s.displayMarks();
s.updateMarks();
s.displayMarks();
