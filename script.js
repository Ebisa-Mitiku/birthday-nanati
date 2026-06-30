const startBtn = document.getElementById("startBtn");

const home = document.getElementById("home");
const gift = document.getElementById("gift");
const letter = document.getElementById("letter");
const gallery = document.getElementById("gallery");
const cake = document.getElementById("cake");

let musicPlayed = false;

/* START */
startBtn.onclick = () => {

home.style.display = "none";
gift.style.display = "block";

playMusic();
}

/* GIFT CLICK */
gift.onclick = () => {

gift.style.display = "none";
letter.style.display = "block";

typeWriter();
}

/* TYPEWRITER */
const text =
"Happy Birthday Nanati ❤️\n\nMay God bless you with happiness, peace, and success.\nYou are truly special and loved.";

let i = 0;

function typeWriter(){

let el = document.getElementById("type");

if(i < text.length){
el.innerHTML += text.charAt(i);
i++;
setTimeout(typeWriter,40);
}
else{
setTimeout(()=>{
letter.style.display="none";
gallery.style.display="block";
cake.style.display="block";
},1000);
}
}

/* MUSIC */
function playMusic(){
if(!musicPlayed){
let audio = new Audio("https://www.bensound.com/bensound-music/bensound-happy.mp3");
audio.loop = true;
audio.play();
musicPlayed = true;
}
}

/* FIREWORKS */
document.addEventListener("click",(e)=>{
if(e.target.tagName==="SPAN"){
spawnFireworks();
}
});

function spawnFireworks(){
for(let i=0;i<15;i++){
let s = document.createElement("div");
s.innerHTML="✨";
s.style.position="absolute";
s.style.left=Math.random()*100+"vw";
s.style.top=Math.random()*100+"vh";
document.getElementById("fireworks").appendChild(s);

setTimeout(()=>s.remove(),1000);
}
}