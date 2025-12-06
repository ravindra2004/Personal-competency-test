// QUESTIONS
const QUESTIONS = {
  1: {
    title: "Communication",
    text: "I convey ideas clearly and adapt my communication for easy understanding."
  },
  2: {
    title: "Leadership",
    text: "I inspire teams to work together and achieve common goals."
  },
  3: {
    title: "Management",
    text: "I coordinate people and resources to ensure projects run efficiently."
  },
  4: {
    title: "Decision Making",
    text: "I remain confident and make thoughtful decisions even under pressure."
  },
  5: {
    title: "Problem Solving",
    text: "I analyze challenges as they arise and find practical solutions quickly."
  }
};

// Interpret score
function interpretScore(score){
  if(score >= 21) return {label:"Marvelous leadership skills", color:"#10b981", advice:"Outstanding strengths in leadership, communication & decision-making."};
  if(score >= 16) return {label:"Strong leadership skills", color:"#06b6d4", advice:"You have solid potential. Keep polishing these skills."};
  if(score >= 11) return {label:"Developing leader", color:"#f59e0b", advice:"Skills are developing but inconsistent. Practice will help."};
  return {label:"Needs Improvement", color:"#ef4444", advice:"Consider training & mentoring to improve core competencies."};
}

// Render questions vertically
const root = document.getElementById("questions");

Object.entries(QUESTIONS).forEach(([id, q]) => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="qnum">${id}</div>
    <div class="qtext">${q.title}</div>
    <div class="qdesc">${q.text}</div>

    <div class="opts" data-q="${id}">
      ${[1,2,3,4,5].map(val => `
        <label class="opt" data-val="${val}">
          <input type="radio" name="q${id}" value="${val}">
          <span>${val}</span>
          <small>${labelText(val)}</small>
        </label>
      `).join("")}
    </div>
  `;
  root.appendChild(card);
});

// Labels for numbers
function labelText(v){
  return ["","Strongly Disagree","Disagree","Neutral","Agree","Strongly Agree"][v];
}

// Selecting an option
root.addEventListener("click", (e) => {
  const opt = e.target.closest(".opt");
  if(!opt) return;

  const wrap = opt.closest(".opts");
  wrap.querySelectorAll(".opt").forEach(o => o.classList.remove("selected"));
  opt.classList.add("selected");
  opt.querySelector("input").checked = true;

  checkAnswered();
});

// Enable button if all answered
function checkAnswered(){
  const ok = [1,2,3,4,5].every(i => document.querySelector(`input[name="q${i}"]:checked`));
  document.getElementById("submitBtn").disabled = !ok;
}

// Submit
let chart = null;

document.getElementById("testForm").addEventListener("submit", function(e){
  e.preventDefault();

  let total = 0;
  const answers = {};

  for(let i=1;i<=5;i++){
    const val = Number(document.querySelector(`input[name="q${i}"]:checked`).value);
    answers[i] = val;
    total += val;
  }

  const result = interpretScore(total);

  document.getElementById("scoreText").innerHTML = `Score: <strong>${total} / 25</strong>`;
  document.getElementById("interpretText").textContent = result.label;
  document.getElementById("interpretText").style.color = result.color;
  document.getElementById("advice").textContent = result.advice;

  showChart(total, result.color);

  // Suggestions
  const list = document.getElementById("suggestionList");
  list.innerHTML = "";
  list.appendChild(li("Practice communication & clarity daily."));
  list.appendChild(li("Improve decision-making by reviewing past choices."));
  if(answers[1] <= 3) list.appendChild(li("Improve clarity — practice summarizing ideas."));
  if(answers[5] <= 3) list.appendChild(li("Strengthen problem-solving with structured thinking."));

  document.getElementById("resultsPanel").classList.remove("hidden");
});

// helper
function li(t){ const el=document.createElement("li"); el.textContent=t; return el; }

// Donut chart
function showChart(score, color){
  const percent = Math.round((score/25)*100);
  const ctx = document.getElementById("donutChart").getContext("2d");

  if(chart) chart.destroy();

  chart = new Chart(ctx,{
    type:"doughnut",
    data:{
      labels:["Score","Remaining"],
      datasets:[{
        data:[percent,100-percent],
        backgroundColor:[color,"#e2e8f0"]
      }]
    },
    options:{
      cutout:"70%",
      plugins:{legend:{display:false}}
    }
  });
}

// Restart
document.getElementById("restartBtn").addEventListener("click",()=>{
  document.querySelectorAll("input[type=radio]").forEach(r=>r.checked=false);
  document.querySelectorAll(".selected").forEach(el=>el.classList.remove("selected"));
  document.getElementById("resultsPanel").classList.add("hidden");
  document.getElementById("submitBtn").disabled = true;
  window.scrollTo({top:0, behavior:"smooth"});
});
