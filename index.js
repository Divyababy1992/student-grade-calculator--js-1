

let button = document.getElementById("button");
button.addEventListener("click", calculateGrade);

function calculateGrade() {








    

    let english = parseFloat(prompt("what is your marks in English?"));
    let maths = parseFloat(prompt("what is your marks in Maths?"))
    let physics = parseFloat(prompt("what is your marks in Physics?"))
    let chemistry = parseFloat(prompt("what is your marks in Chemistry?"))
    let biology = parseFloat(prompt("whatr is  your marks in Biology?"))

    let total = english + maths + physics + chemistry + biology;
   
    let averageMarks = (total / 500) * 100;
let grade="";
  

    if (averageMarks >= 90) {
         grade ="A+"
    } else if (averageMarks >= 80 && averageMarks <= 89) {
        grade = "A"
    } else if (averageMarks >= 70 && averageMarks <= 79) {
        grade = "B"
    } else if (averageMarks >= 60 && averageMarks <= 69) {
        grade = "C"
    } else if (averageMarks >= 50 && averageMarks < 59) {
        grade = "D"
    } else 
    {
        grade= "F"
    }
     alert(`Total is ${total}/500  `  +  `average is ${averageMarks}  ` + `grade is ${grade}`);
}

calculateGrade();