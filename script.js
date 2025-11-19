
let questions = [];
let order = [];
let currentIndex = 0;
let score = 0;

async function loadQuestions(){
  const res = await fetch("questions.json");
  questions = await res.json();
  document.getElementById("total").textContent = questions.length;
  initGame();
}

function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function initGame(){
  order = [...Array(questions.length).keys()];
  shuffle(order);
  currentIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion(){
  const q = questions[order[currentIndex]];
  document.getElementById("current").textContent = currentIndex+1;
  document.getElementById("question").textContent = q.q;
  document.getElementById("answerBox").value = "";
  document.getElementById("next").style.display = "inline-block";
}

document.getElementById("next").addEventListener("click", ()=>{
  const userAns = document.getElementById("answerBox").value.trim();
  const correct = questions[order[currentIndex]].a.trim();
  if(userAns !== "") score++;
  currentIndex++;
  if(currentIndex >= questions.length) showResult();
  else showQuestion();
});

document.getElementById("restart").addEventListener("click", ()=>{
  initGame();
  document.getElementById("result").style.display="none";
  document.getElementById("card").style.display="block";
});

function showResult(){
  document.getElementById("card").style.display="none";
  document.getElementById("result").style.display="block";
  document.getElementById("scoreText").textContent = `امتیاز: ${score} از ${questions.length}`;
  document.getElementById("details").textContent = "می‌توانید دوباره تلاش کنید!";
}

loadQuestions();
