function excerciseOne(){
  let exercise1 = document.getElementById("exercise1")
  let idOfSelector1 = document.getElementById("idOfSelector1")
  
  let activity1of1 = document.getElementById("activity1of1")
  
  exercise1.addEventListener("click", event => {
  idOfSelector1.classList.toggle("hidden");
  idOfSelector2.classList.add("hidden");
  idOfSelector3.classList.add("hidden");
  idOfSelector4.classList.add("hidden");
  
  let currentExercise = document.getElementById("currentExercise")
  currentExercise.textContent = "Exercise 1";
})

let resultOfEx1 = document.getElementById("resultOfEx1")
let ex1Act1 = document.getElementById("ex1Act1")





}
/*********=====================================******/

function excerciseTwo() {
  let exercise2 = document.getElementById("exercise2")
  
  let idOfSelector2 = document.getElementById("idOfSelector2")
  
  exercise2.addEventListener("click", event => {
idOfSelector1.classList.add("hidden");
idOfSelector2.classList.toggle("hidden");
idOfSelector3.classList.add("hidden");
idOfSelector4.classList.add("hidden");

let currentExercise = document.getElementById("currentExercise")
currentExercise.textContent = "Exercise 2";

resultOfEx3.classList.toggle("hidden")
  })
  
  let activity1of2 = document.getElementById("activity1of2")
  let activity2of2 = document.getElementById("activity2of2")
  let activity3of2 = document.getElementById("activity3of2")
  let activity4of2 = document.getElementById("activity4of2")
  let activity5of2 = document.getElementById("activity5of2")
  let activity6of2 = document.getElementById("activity6of2")
  let activity7of2 = document.getElementById("activity7of2")
  
let resultOfEx2 = document.getElementById("resultOfEx2")
let ex2Act1 = document.getElementById("ex2Act1")
let ex2Act2 = document.getElementById("ex2Act2")
let ex2Act3 = document.getElementById("ex2Act3")
let ex2Act4 = document.getElementById("ex2Act4")
let ex2Act5 = document.getElementById("ex2Act5")
let ex2Act6 = document.getElementById("ex2Act6")
let ex2Act7 = document.getElementById("ex2Act7")
  
  
}

/*********=====================================******/

function excerciseThree() {
  let exercise3 = document.getElementById("exercise3")
  
  let idOfSelector3 = document.getElementById("idOfSelector3")

  let activity1of3 = document.getElementById("activity1of3")
  let activity2of3 = document.getElementById("activity2of3")
  let activity3of3 = document.getElementById("activity3of3")
  let activity4of3 = document.getElementById("activity4of3")
  let activity5of3 = document.getElementById("activity5of3")
  let activity6of3 = document.getElementById("activity6of3")
  let activity7of3 = document.getElementById("activity7of3")
  let activity8of3 = document.getElementById("activity8of3")
  
  exercise3.addEventListener("click", event => {
idOfSelector1.classList.add("hidden");
idOfSelector2.classList.add("hidden");
idOfSelector3.classList.toggle("hidden");
idOfSelector4.classList.add("hidden");

let currentExercise = document.getElementById("currentExercise")
currentExercise.textContent = "Exercise 3";
})

let resultOfEx3 = document.getElementById("resultOfEx3")
let idOfresultViewerContent = document.getElementById("idOfresultViewerContent")
let ex3Act1 = document.getElementById("ex3Act1")
let ex3Act2 = document.getElementById("ex3Act2")
let ex3Act3 = document.getElementById("ex3Act3")
let ex3Act4 = document.getElementById("ex3Act4")
let ex3Act5 = document.getElementById("ex3Act5")
let ex3Act6 = document.getElementById("ex3Act6")
let ex3Act7 = document.getElementById("ex3Act7")
let ex3Act8 = document.getElementById("ex3Act8")

exercise3.addEventListener("click", event=> {
  resultOfEx3.classList.toggle("hidden");
  ex3Act1.classList.toggle("hidden")
  ex3Act2.classList.toggle("hidden")
  ex3Act3.classList.toggle("hidden")
  ex3Act4.classList.toggle("hidden")
  ex3Act5.classList.toggle("hidden")
  ex3Act6.classList.toggle("hidden")
  ex3Act7.classList.toggle("hidden")
  ex3Act8.classList.toggle("hidden")
})


/*Activity 1 of Exercise 3*/
activity1of3.addEventListener("click", event => {
ex3Act1.classList.toggle("hidden")
ex3Act2.classList.add("hidden")
ex3Act3.classList.add("hidden")
ex3Act4.classList.add("hidden")
ex3Act5.classList.add("hidden")
ex3Act6.classList.add("hidden")
ex3Act7.classList.add("hidden")
ex3Act8.classList.add("hidden")
})

let darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
  document.body.classList.add("darkMode");
});

/*Activity 2 of Exercise 3*/
activity2of3.addEventListener("click", event => {
  ex3Act1.classList.add("hidden")
  ex3Act2.classList.toggle("hidden")
  ex3Act3.classList.add("hidden")
  ex3Act4.classList.add("hidden")
  ex3Act5.classList.add("hidden")
  ex3Act6.classList.add("hidden")
  ex3Act7.classList.add("hidden")
  ex3Act8.classList.add("hidden")
})

let darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("darkRedMode");
});
/*____________________________*/

/*Activity 3 of Exercise 3*/
activity3of3.addEventListener("click", event => {
  ex3Act1.classList.add("hidden")
  ex3Act2.classList.add("hidden")
  ex3Act3.classList.toggle("hidden")
  ex3Act4.classList.add("hidden")
  ex3Act5.classList.add("hidden")
  ex3Act6.classList.add("hidden")
  ex3Act7.classList.add("hidden")
  ex3Act8.classList.add("hidden")
})

let addListBtn = document.getElementById("addListBtn")
let myList = document.getElementById("myList")

let list = myList;

addListBtn.addEventListener('click', event => {
  let li = document.createElement('li');
  li.textContent = 'New Item';
  list.appendChild(li);
});

 let addListBtnWithName = document.getElementById("addListBtnWithName")
 addListBtnWithName.addEventListener("click", event =>{
   let li = document.createElement('li')
   li.textContent = window.prompt("Enter Name")
  
   list.appendChild(li)
 })


/*____________________________*/

/*Activity 4 of Exercise 3*/
activity4of3.addEventListener("click", event => {
  ex3Act1.classList.add("hidden")
  ex3Act2.classList.add("hidden")
  ex3Act3.classList.add("hidden")
  ex3Act4.classList.toggle("hidden")
  ex3Act5.classList.add("hidden")
  ex3Act6.classList.add("hidden")
  ex3Act7.classList.add("hidden")
  ex3Act8.classList.add("hidden")
})

let inputField = document.getElementById("inputField")
let paragPrint = document.getElementById("paragPrint")
let paragResult = document.getElementById("paragResult")
let removeParag = document.getElementById("removeParag")

paragPrint.addEventListener("click", event => {
  let result = inputField.value;
  paragResult.textContent = result
})
removeParag.addEventListener("click", event =>{
  paragResult.remove()
})

/*Activity 5 of Exercise 3*/
activity5of3.addEventListener("click", event => {
  ex3Act1.classList.add("hidden")
  ex3Act2.classList.add("hidden")
  ex3Act3.classList.add("hidden")
  ex3Act4.classList.add("hidden")
  ex3Act5.classList.toggle("hidden")
  ex3Act6.classList.add("hidden")
  ex3Act7.classList.add("hidden")
  ex3Act8.classList.add("hidden")
})

let act5inputfield = document.getElementById("act5inputfield")
let count = document.getElementById("count")

act5inputfield.addEventListener("input", event => {
  count.textContent = act5inputfield.value.length
  
})


/*Activity 6 of Exercise 3*/
activity6of3.addEventListener("click", event => {
  ex3Act1.classList.add("hidden")
  ex3Act2.classList.add("hidden")
  ex3Act3.classList.add("hidden")
  ex3Act4.classList.add("hidden")
  ex3Act5.classList.add("hidden")
  ex3Act6.classList.toggle("hidden")
  ex3Act7.classList.add("hidden")
  ex3Act8.classList.add("hidden")
})

let num1 = document.getElementById("num1")
let num2 = document.getElementById("num2")
let addNums = document.getElementById("addNums")
let answerOfNum = document.getElementById("answerOfNum")

addNums.addEventListener("click", event =>{
 let sum = Number(num1.value) + Number(num2.value)
 answerOfNum.textContent = sum
})

/*Activity 7 of Exercise 3*/
activity7of3.addEventListener("click", event => {
  ex3Act1.classList.add("hidden")
  ex3Act2.classList.add("hidden")
  ex3Act3.classList.add("hidden")
  ex3Act4.classList.add("hidden")
  ex3Act5.classList.add("hidden")
  ex3Act6.classList.add("hidden")
  ex3Act7.classList.toggle("hidden")
  ex3Act8.classList.add("hidden")
})

let myImage = document.getElementById("myImage")
let changeImage = document.getElementById("changeImage")
changeImage.addEventListener("click", event =>{
  myImage.src = "image2.jpg";
})


/*Activity 8 of Exercise 3*/
activity8of3.addEventListener("click", event => {
  ex3Act1.classList.add("hidden")
  ex3Act2.classList.add("hidden")
  ex3Act3.classList.add("hidden")
  ex3Act4.classList.add("hidden")
  ex3Act5.classList.add("hidden")
  ex3Act6.classList.add("hidden")
  ex3Act7.classList.add("hidden")
  ex3Act8.classList.toggle("hidden")
})

const input = document.getElementById("taskInput");
const btn = document.getElementById("addBtn");
const list1 = document.getElementById("taskList");

btn.addEventListener("click", () => {
  
  const li = document.createElement("li");
  
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  
  const text = document.createElement("span");
  text.textContent = input.value;
  
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      text.style.textDecoration = "line-through";
    } else {
      text.style.textDecoration = "none";
    }
  });
  
  li.appendChild(checkbox);
  li.appendChild(text);
  
  list1.appendChild(li);
  
  input.value = "";
});

}

/*********=====================================******/

function excerciseFour() {
  let exercise4 = document.getElementById("exercise4")
  
  let idOfSelector4 = document.getElementById("idOfSelector4")
  
  let activity1of4 = document.getElementById("activity1of4")
  
  exercise4.addEventListener("click", event => {
  idOfSelector1.classList.add("hidden");
  idOfSelector2.classList.add("hidden");
  idOfSelector3.classList.add("hidden");
  idOfSelector4.classList.toggle("hidden");
  
  let currentExercise = document.getElementById("currentExercise")
currentExercise.textContent = "Exercise 4";
})

let resultOfEx4 = document.getElementById("resultOfEx4")
let ex4Act1 = document.getElementById("ex4Act1")
activity1of4.addEventListener("click", event =>{
  ex4Act1.classList.toggle("hidden")
})

/*Aaaaaaa**/
const quizContainer = document.getElementById("quizContainer")
const examContainer = document.getElementById("examContainer")
const mcoContainer = document.getElementById("mcoContainer")

const final = document.getElementById("final")
const grade = document.getElementById("grade")

// Helper to add input dynamically
const addInput = (container) => {
  const input = document.createElement("input")
  input.type = "number"
  input.placeholder = "Enter score"
  input.min = 0
  input.max = 100
  container.appendChild(input)
}

// Buttons to add more scores
document.getElementById("addQuiz").addEventListener("click", () => addInput(quizContainer))
document.getElementById("addExam").addEventListener("click", () => addInput(examContainer))
document.getElementById("addMCO").addEventListener("click", () => addInput(mcoContainer))

// Function to calculate average from container inputs
const average = (container) => {
  const inputs = container.querySelectorAll("input")
  const nums = Array.from(inputs).map(i => Number(i.value)).filter(n => !isNaN(n))
  if (nums.length === 0) return 0
  return nums.reduce((a, b) => a + b, 0) / nums.length
}

// Calculate final grade
document.getElementById("calc").addEventListener("click", () => {
  const qAvg = average(quizContainer)
  const eAvg = average(examContainer)
  const mAvg = average(mcoContainer)
  
  const result = (qAvg * 0.2) + (eAvg * 0.3) + (mAvg * 0.5)
  
  final.textContent = "Final Grade: " + result.toFixed(2)
  
  if (result >= 90) grade.textContent = "Grade: A"
  else if (result >= 80) grade.textContent = "Grade: B"
  else if (result >= 70) grade.textContent = "Grade: C"
  else if (result >= 60) grade.textContent = "Grade: D"
  else grade.textContent = "Grade: F"
})

// Reset everything
document.getElementById("reset").addEventListener("click", () => {
  quizContainer.innerHTML = ""
  examContainer.innerHTML = ""
  mcoContainer.innerHTML = ""
  final.textContent = ""
  grade.textContent = ""
})
}

excerciseOne()
excerciseTwo()
excerciseThree()
excerciseFour()