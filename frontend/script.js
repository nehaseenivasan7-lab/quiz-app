let questions = [];

let current = 0;

let score = 0;

let selectedAnswer = "";

fetch("http://localhost:3000/questions")
.then(res => res.json())
.then(data => {

    questions = data;

    showQuestion();

});

function showQuestion(){

    let q = questions[current];

    document.getElementById("question").innerHTML = q.question;

    let options = document.getElementById("options");

    options.innerHTML="";

    selectedAnswer="";

    q.options.forEach(option=>{

        let div=document.createElement("div");

        div.className="option";

        div.innerHTML=option;

        div.onclick=function(){

            selectedAnswer=option;

            document.querySelectorAll(".option").forEach(x=>x.classList.remove("selected"));

            div.classList.add("selected");

        }

        options.appendChild(div);

    });

}

document.getElementById("nextBtn").onclick=function(){

    if(selectedAnswer==""){

        alert("Select an answer");

        return;

    }

    if(selectedAnswer===questions[current].answer){

        score++;

    }

    current++;

    if(current<questions.length){

        showQuestion();

    }

    else{

        document.getElementById("quiz-box").innerHTML=

        "<h2>Quiz Completed</h2><h3>Your Score : "+score+"/"+questions.length+"</h3>";

    }

}