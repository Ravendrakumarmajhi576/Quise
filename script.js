

let examActive = false;   // 👈 NEW FLAG
let examSubmitted = false;


const PASSWORD = "career@123";



/* ================= QUESTION SETS (20 QUESTIONS EACH) ================= */

const SETS = {
A: [
{q:"Capital of India?",a:"Delhi",o:["Delhi","Mumbai","Chennai","Kolkata"]},
{q:"HTML stands for?",a:"Hyper Text Markup Language",o:["Hyper Text Markup Language","High Text","Home Tool","None"]},
{q:"CSS used for?",a:"Styling",o:["Styling","Logic","Database","Hosting"]},
{q:"JS is?",a:"Programming Language",o:["Programming Language","Markup","Style","None"]},
{q:"Largest planet?",a:"Jupiter",o:["Earth","Mars","Jupiter","Venus"]},
{q:"2 + 2 = ?",a:"4",o:["3","4","5","6"]},
{q:"National animal of India?",a:"Tiger",o:["Lion","Elephant","Tiger","Horse"]},
{q:"CPU stands for?",a:"Central Processing Unit",o:["Central Processing Unit","Control Unit","Computer Power","None"]},
{q:"RAM is?",a:"Volatile Memory",o:["Permanent","Volatile Memory","Storage","None"]},
{q:"WWW stands for?",a:"World Wide Web",o:["World Wide Web","Web World","Wide Web","None"]},

{q:"Father of Computer?",a:"Charles Babbage",o:["Charles Babbage","Alan Turing","Newton","Edison"]},
{q:"India currency?",a:"Rupee",o:["Dollar","Euro","Rupee","Yen"]},
{q:"HTML tag for image?",a:"img",o:["img","image","pic","src"]},
{q:"JS file extension?",a:".js",o:[".java",".js",".html",".css"]},
{q:"Largest ocean?",a:"Pacific",o:["Indian","Atlantic","Pacific","Arctic"]},
{q:"Browser example?",a:"Chrome",o:["Chrome","Linux","Windows","Android"]},
{q:"Binary of 2?",a:"10",o:["10","11","01","00"]},
{q:"Input tag used for?",a:"User Input",o:["Design","Output","User Input","Style"]},
{q:"CSS stands for?",a:"Cascading Style Sheets",o:["Creative Style","Cascading Style Sheets","Computer Style","None"]},
{q:"Google CEO?",a:"Sundar Pichai",o:["Bill Gates","Sundar Pichai","Elon Musk","Steve Jobs"]}
],

/* For demo: same questions copied */
B: [],
C: []
};

// copy A into B & C
SETS.B = JSON.parse(JSON.stringify(SETS.A));
SETS.C = JSON.parse(JSON.stringify(SETS.A));

/* ================= VARIABLES ================= */

let questions=[], index=0;
let visited=[], answered=[];
let userAnswers=[];
let timer;

/* ================= LOGIN ================= */

function login(){
    if(document.getElementById("password").value !== PASSWORD){
        alert("Invalid Password");
        return;
    }

    const roll = document.getElementById("roll").value;
sessionStorage.setItem("rollNumber", roll);

    document.getElementById("login").classList.add("hidden");
    document.getElementById("wait").classList.remove("hidden");
    startWait();
}

/* ================= WAIT (DEMO 10s) ================= */

function startWait(){
    let t = 10;
    const w = setInterval(()=>{
        document.getElementById("waitTime").innerText = `Exam starts in ${t}s`;
        t--;
        if(t < 0){
            clearInterval(w);
            startExam();
        }
    },1000);
}

/* ================= START EXAM ================= */

function startExam(){


    startCamera();

applyWatermark();



    
    document.getElementById("wait").classList.add("hidden");
    document.getElementById("exam").classList.remove("hidden");
    document.getElementById("examButtons").classList.remove("hidden");


    const setArr=["A","B","C"];
    const set=setArr[Math.floor(Math.random()*3)];
    questions=SETS[set];

    document.getElementById("setName").innerText=`Question Set: SET ${set}`;
    document.getElementById("totalQ").innerText=questions.length;

    visited=new Array(questions.length).fill(false);
    answered=new Array(questions.length).fill(false);
    userAnswers=new Array(questions.length).fill(null);

    startTimer(3600);
    loadQuestion();
}

/* ================= TIMER ================= */

function startTimer(sec){
    timer=setInterval(()=>{
        let h=Math.floor(sec/3600);
        let m=Math.floor((sec%3600)/60);
        let s=sec%60;
        document.getElementById("timer").innerText=
        `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
        sec--;
        if(sec<0){
            clearInterval(timer);
            finishExam();
        }
    },1000);
}

/* ================= LOAD QUESTION ================= */

function loadQuestion(){
    visited[index]=true;
    const q=questions[index];
    document.getElementById("question").innerText=(index+1)+". "+q.q;
    const opt=document.getElementById("options");
    opt.innerHTML="";

    q.o.forEach(op=>{
        const b=document.createElement("button");
        b.innerText=op;
        b.onclick=()=>selectAnswer(op,b);
        opt.appendChild(b);
    });
    updateStats();
}

/* ================= SELECT ================= */

function selectAnswer(ans,btn){
    answered[index]=true;
    userAnswers[index]=ans;
    document.querySelectorAll(".options button").forEach(b=>b.classList.remove("selected"));
    btn.classList.add("selected");
    updateStats();
}

/* ================= NEXT ================= */

function nextQuestion(){
    if(index<questions.length-1){
        index++;
        loadQuestion();
    }else{
        finishExam();
    }
}

/* ================= FINISH + ANSWER KEY ================= */

function finishExam(){
    clearInterval(timer);
    document.getElementById("exam").innerHTML="<h2>Answer Key</h2>";

    questions.forEach((q,i)=>{
        document.getElementById("exam").innerHTML+=`
        <p><b>Q${i+1}:</b> ${q.q}<br>
        ✅ <b>Correct:</b> ${q.a}<br>
        📝 <b>Your Answer:</b> ${userAnswers[i] ?? "Not Answered"}
        </p><hr>`;
    });
}

/* ================= STATS ================= */

function updateStats(){
    let att=answered.filter(a=>a).length;
    let vis=visited.filter(v=>v).length;
    document.getElementById("attempted").innerText=att;
    document.getElementById("visitedOnly").innerText=vis-att;
    document.getElementById("notAttempted").innerText=questions.length-vis;
}

function applyWatermark(){
    const roll = sessionStorage.getItem("rollNumber");
    const wm = document.getElementById("watermark");
    const roll2 = document.getElementById("roll").value;

    wm.innerText=roll2 ;
}

function startCamera(){
    const video = document.getElementById("camera");

    if(navigator.mediaDevices && navigator.mediaDevices.getUserMedia){
        navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            video.srcObject = stream;
        })
        .catch(err => {
            alert("Camera access required for exam!");
        });
    }
}
function autoSubmitExam(reason){
    if(examSubmitted) return;

    examSubmitted = true;
    alert(" Exam Auto Submitted!\nReason: " + reason);


   
    submitExam();
      
}
// TAB CHANGE DETECT
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        autoSubmitExam("Tab switched / Window changed");
    }
});

// WINDOW BLUR DETECT
window.addEventListener("blur", () => {
    autoSubmitExam("Window focus lost");
});

function openFullScreen(){
    let elem = document.documentElement;

    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) { // Safari
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { // IE11
        elem.msRequestFullscreen();
    }
}

