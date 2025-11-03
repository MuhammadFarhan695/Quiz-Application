var step1 = document.getElementById("step1");
var step2 = document.getElementById("step2");
var step3 = document.getElementById("step3");
var step4 = document.getElementById("step4");

var next1 = document.getElementById("next1");
var startQuizBtn = document.getElementById("startQuiz");
var restartBtn = document.getElementById("restart");
var timerEl=document.getElementById("timer");


var user = {};
var index = 0;
var score = 0;
var missed = 0;
var timeLeft = 10;
var timer;

var questions = [
  { q:"What does HTML stand for?", 
    options:[
        "Hyper Text Markup Language", 
        "High Text Making Language", 
        "Home Tool Markup Language"], 

         a: 0 
},

  { q:"Which tag is used to link CSS file?", 
    options:[
        "<css>", 
        "<style>", 
        "<link>"],

        a: 2 
},

  { q: "Which symbol selects id in CSS?", 
    options:[
        ".", 
        "#", 
        "*"],

        a: 1 
    },

  { q: "CSS stands for?", 
    options:[
        "Creative Style Sheets", 
        "Cascading Style Sheets", 
        "Computer Style Syntax"],

        a: 1 
    },

  { q: "Which keyword declares variable in JS?", 
    options:[
        "let", 
        "def", 
        "make"],

        a: 0 
    },

  { q: "Which tag runs JS in HTML?", 
    options:[
        "<js>", 
        "<script>", 
        "<code>"],

        a: 1 
    },

  { q: "Which property sets background color?", 
    options:[
        "color", 
        "background-color", 
        "bg-color"], 
        
        a: 1 
    },

  { q: "Which company developed JavaScript?", 
    options:[
        "Netscape", 
        "Microsoft", 
        "Sun Microsystems"], 
        
        a: 0 
    },

  { q:"Inside which HTML element do we put JS?", 
    options:[
        "<scripting>", 
        "<script>", 
        "<js>"], 
        
        a: 1 
    },

  { q: "What does CSS mean?", 
    options:[
        "Cascading Style Sheets", 
        "Creative Style System", 
        "Custom Sheet Syntax"], 
        
        a: 0 
    }
];

next1.onclick = () => {
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var roll = document.getElementById("roll").value.trim();
  var institute = document.getElementById("institute").value.trim();

  if (!name || !email || !roll || !institute) {
    alert("Please fill all fields!");
    return;
  }

  user = { name, email, roll, institute };
  document.getElementById("d-name").textContent = name;
  document.getElementById("d-email").textContent = email;
  document.getElementById("d-roll").textContent = roll;
  document.getElementById("d-institute").textContent = institute;

  step1.classList.add("hide");
  step2.classList.remove("hide");
};

startQuizBtn.onclick = () => {
  step2.classList.add("hide");
  step3.classList.remove("hide");
  index = 0;
  score = 0;
  missed = 0;
  showQuestion();
};

function showQuestion() {
  if(index>=questions.length){showResult();return;}
  var q = questions[index];
  document.getElementById("question").textContent = `${index + 1}. ${q.q}`;
  var optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  q.options.forEach((opt, i) => {
    var btn = document.createElement("button");
    btn.classList.add("option");
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i);
    optionsDiv.appendChild(btn);
  });
  startTimer();
}

function startTimer(){
  clearInterval(timer);
  timeLeft=10;
  timerEl.textContent=timeLeft;
  timer=setInterval(()=>{
    timeLeft--;
    timerEl.textContent=timeLeft;
    if(timeLeft<=0){
      clearInterval(timer);
      missed++;
      index++;
      showQuestion();
    }
  },1000);
}


function selectAnswer(selected) {
  clearInterval(timer);
  var q = questions[index];
  var buttons = document.querySelectorAll(".option");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.a) btn.classList.add("correct");
    if (i === selected && i !== q.a) btn.classList.add("wrong");
  });
  if (selected === q.a) score++;
  setTimeout(()=>{index++;showQuestion();},800);
}

function showResult() {
  clearInterval(timer);
  step3.classList.add("hide");
  step4.classList.remove("hide");

  var total = questions.length;
  var correct = score;
  var wrong = total - score - missed;
  var percent = Math.round((score / total) * 100);

  document.getElementById("r-name").textContent = user.name;
  document.getElementById("r-email").textContent = user.email;
  document.getElementById("r-roll").textContent = user.roll;
  document.getElementById("r-institute").textContent = user.institute;

  document.getElementById("total").textContent = total;
  document.getElementById("correct").textContent = correct;
  document.getElementById("wrong").textContent = wrong;
  document.getElementById("percent").textContent = percent;
  document.getElementById("missed").textContent=missed;
  
  
  var msg = document.getElementById("resultMsg");
  if (percent >= 60) {
    msg.textContent = "Congratulations! You Passed!";
    msg.className = "result-msg pass";
  } else {
    msg.textContent = "Sorry! You Failed. Try Again!";
    msg.className = "result-msg fail";
  }
}


restartBtn.onclick = () => {
  step4.classList.add("hide");
  step1.classList.remove("hide");
};