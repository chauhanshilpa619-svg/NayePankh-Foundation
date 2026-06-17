// =========================
// AOS
// =========================

AOS.init({
    duration:1000,
    once:true
});

// =========================
// Counter
// =========================

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

let target=+counter.dataset.target;

let count=0;

let speed=target/150;

function update(){

count+=speed;

if(count<target){

counter.innerText=Math.ceil(count).toLocaleString()+"+";

requestAnimationFrame(update);

}
else{

counter.innerText=target.toLocaleString()+"+";

}

}

update();

});

// =========================
// Smooth Scroll
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});

// =========================
// Dark Mode
// =========================

const btn=document.getElementById("theme-toggle");

btn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

btn.innerHTML="☀️";

}
else{

btn.innerHTML="🌙";

}

});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.classList.remove("hidden");

}else{

topBtn.classList.add("hidden");

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});