// ===============================
// QUESTIONS
// ===============================

const questions = [
{
question:"Which language is used to design web pages?",
options:["HTML","Java","Python","C"],
answer:"HTML"
},
{
question:"Which language is used for styling?",
options:["CSS","Java","C","Python"],
answer:"CSS"
},
{
question:"Which language makes webpages interactive?",
options:["JavaScript","C++","Java","PHP"],
answer:"JavaScript"
},
{
question:"HTML stands for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Transfer Markup Language",
"Home Tool Markup Language"
],
answer:"Hyper Text Markup Language"
},
{
question:"Which company developed Java?",
options:["Sun Microsystems","Google","Microsoft","IBM"],
answer:"Sun Microsystems"
},
{
question:"Which keyword declares a variable in JavaScript?",
options:["let","int","String","float"],
answer:"let"
},
{
question:"Which symbol is used for comments in JavaScript?",
options:["//","#","<!-- -->","**"],
answer:"//"
},
{
question:"Which HTML tag creates a hyperlink?",
options:["<a>","<link>","<href>","<url>"],
answer:"<a>"
},
{
question:"Which CSS property changes text color?",
options:["color","background","font","style"],
answer:"color"
},
{
question:"Which HTML tag inserts an image?",
options:["<img>","<picture>","<image>","<src>"],
answer:"<img>"
},
{
question:"Which method prints in browser console?",
options:["console.log()","print()","echo()","printf()"],
answer:"console.log()"
},
{
question:"Which operator compares both value and datatype?",
options:["===","==","=","!="],
answer:"==="
},
{
question:"Which company created Git?",
options:["Linus Torvalds","Microsoft","Google","IBM"],
answer:"Linus Torvalds"
},
{
question:"Which command uploads commits to GitHub?",
options:["git push","git add","git clone","git status"],
answer:"git push"
},
{
question:"Which command checks branch?",
options:["git branch","git status","git log","git init"],
answer:"git branch"
},
{
question:"Which tag creates a table row?",
options:["<tr>","<td>","<table>","<th>"],
answer:"<tr>"
},
{
question:"Which HTML tag is used for headings?",
options:["<h1>","<p>","<div>","<span>"],
answer:"<h1>"
},
{
question:"Which function displays alert box?",
options:["alert()","prompt()","confirm()","message()"],
answer:"alert()"
},
{
question:"Which CSS property changes background color?",
options:["background","color","bgcolor","background-color"],
answer:"background-color"
},
{
question:"GitHub is mainly used for?",
options:[
"Version Control",
"Photo Editing",
"Video Editing",
"Database"
],
answer:"Version Control"
}
];

let currentQuestion = 0;
let score = 0;
let wrong = 0;
let selectedAnswer = "";
let answers = [];

let studentName = "";
let registerNo = "";

let totalTime = 20 * 60;
let timer;

// ===============================
// LOGIN
// ===============================

function showInstructions(){

studentName =
document.getElementById("studentName").value.trim();

registerNo =
document.getElementById("registerNo").value.trim();

if(studentName=="" || registerNo==""){

alert("Please Enter Name and Register Number");

return;

}

document.getElementById("displayName").innerHTML=studentName;
document.getElementById("displayReg").innerHTML=registerNo;

document.getElementById("loginPage").classList.add("hidden");
document.getElementById("instructionPage").classList.remove("hidden");

}

// ===============================
// START QUIZ
// ===============================

function startQuiz(){

document.getElementById("instructionPage").classList.add("hidden");

document.getElementById("quizPage").classList.remove("hidden");

document.getElementById("quizStudent").innerHTML=studentName;

startTimer();

showQuestion();

}

// ===============================
// TIMER
// ===============================

function startTimer(){

timer=setInterval(function(){

let minutes=Math.floor(totalTime/60);

let seconds=totalTime%60;

if(seconds<10){

seconds="0"+seconds;

}

document.getElementById("timer").innerHTML=

minutes+":"+seconds;

totalTime--;

if(totalTime<0){

clearInterval(timer);

finishQuiz();

}

},1000);

}
// ===============================
// SHOW QUESTION
// ===============================

function showQuestion(){

let q = questions[currentQuestion];

document.getElementById("questionNumber").innerHTML =
"Question " + (currentQuestion + 1) + " of " + questions.length;

document.getElementById("question").innerHTML = q.question;

let options = document.getElementById("options");

options.innerHTML = "";

selectedAnswer = answers[currentQuestion] || "";

q.options.forEach(option=>{

let div=document.createElement("div");

div.className="option";

div.innerHTML=option;

if(option===selectedAnswer){

div.classList.add("selected");

}

div.onclick=function(){

selectedAnswer=option;

answers[currentQuestion]=option;

document.querySelectorAll(".option").forEach(x=>{

x.classList.remove("selected");

});

div.classList.add("selected");

}

options.appendChild(div);

});

updateProgress();

}

// ===============================
// PROGRESS BAR
// ===============================

function updateProgress(){

let progress=((currentQuestion+1)/questions.length)*100;

document.getElementById("progressBar").style.width=

progress+"%";

}

// ===============================
// PREVIOUS BUTTON
// ===============================

document.getElementById("prevBtn").onclick=function(){

if(currentQuestion>0){

currentQuestion--;

showQuestion();

}

}

// ===============================
// NEXT BUTTON
// ===============================

document.getElementById("nextBtn").onclick=function(){

if(selectedAnswer==""){

alert("Please select an answer.");

return;

}

if(currentQuestion<questions.length-1){

currentQuestion++;

showQuestion();

}
else{

finishQuiz();

}

}

// ===============================
// FINISH QUIZ
// ===============================

function finishQuiz(){

clearInterval(timer);

score = 0;
wrong = 0;

for(let i=0;i<questions.length;i++){

if(answers[i]===questions[i].answer){

score++;

}
else{

wrong++;

}

}

let percentage=((score/questions.length)*100).toFixed(2);

let grade="F";

if(percentage>=90){

grade="A+";

}
else if(percentage>=80){

grade="A";

}
else if(percentage>=70){

grade="B";

}
else if(percentage>=60){

grade="C";

}
else if(percentage>=50){

grade="D";

}

document.getElementById("quizPage").classList.add("hidden");

document.getElementById("resultPage").classList.remove("hidden");

document.getElementById("studentResult").innerHTML=

"Student : <b>"+studentName+"</b><br>Register No : <b>"+registerNo+"</b>";

document.getElementById("totalQuestions").innerHTML=

questions.length;

document.getElementById("correctAnswers").innerHTML=

score;

document.getElementById("wrongAnswers").innerHTML=

wrong;

document.getElementById("correctCount").innerHTML=

score;

document.getElementById("wrongCount").innerHTML=

wrong;

document.getElementById("percentage").innerHTML=

percentage+"%";

document.getElementById("grade").innerHTML=

grade;

// Performance Message

let msg="";

if(percentage>=90){

msg="🏆 Outstanding Performance!";

}
else if(percentage>=75){

msg="🎉 Very Good!";

}
else if(percentage>=60){

msg="👍 Good Job!";

}
else{

msg="📚 Keep Practicing!";

}

let p=document.createElement("h2");

p.style.marginTop="20px";

p.style.color="green";

p.innerHTML=msg;

document.getElementById("resultPage").appendChild(p);

}

// ===============================
// RESTART QUIZ
// ===============================

function restartQuiz(){

location.reload();

}

// ===============================
// KEYBOARD SHORTCUT
// ===============================

document.addEventListener("keydown",function(e){

if(e.key==="Enter"){

let next=document.getElementById("nextBtn");

if(!document.getElementById("quizPage").classList.contains("hidden")){

next.click();

}

}

});