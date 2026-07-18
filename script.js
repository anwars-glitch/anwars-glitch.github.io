// ================= Loader =================

window.addEventListener("load", function(){

const loader = document.querySelector(".loader");

if(loader){

setTimeout(()=>{

loader.style.display="none";

},1500);

}

});




// ================= Typing Animation =================

const heroTitle = document.querySelector(".hero h2");


if(heroTitle){


const words=[

"BCA Student",

"Web Developer",

"Coding Enthusiast",

"Frontend Developer",

"Future Full Stack Developer"

];


let wordIndex=0;

let charIndex=0;

let deleting=false;



function typeEffect(){


let currentWord=words[wordIndex];



if(!deleting){


heroTitle.textContent=currentWord.substring(0,charIndex++);



if(charIndex > currentWord.length){


deleting=true;


setTimeout(typeEffect,1200);


return;

}



}else{


heroTitle.textContent=currentWord.substring(0,charIndex--);



if(charIndex < 0){


deleting=false;


wordIndex++;



if(wordIndex >= words.length){

wordIndex=0;

}


}

}


setTimeout(typeEffect,deleting ? 60 : 100);


}



typeEffect();


}





// ================= Smooth Scroll =================


document.querySelectorAll("nav a").forEach(link=>{


link.addEventListener("click",function(e){


e.preventDefault();



let target=document.querySelector(
this.getAttribute("href")
);



if(target){


target.scrollIntoView({

behavior:"smooth"

});


}



});


});






// ================= Contact Form =================


const form=document.querySelector("form");


if(form){


form.addEventListener("submit",function(e){


e.preventDefault();



alert("Thank you for contacting me!");



form.reset();



});


}







// ================= Back To Top Button =================


const topBtn=document.getElementById("topBtn");



if(topBtn){


topBtn.style.display="none";



window.addEventListener("scroll",()=>{


if(window.scrollY > 400){


topBtn.style.display="block";


}else{


topBtn.style.display="none";


}


});



topBtn.addEventListener("click",()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});


}







// ================= Dark Light Mode =================


const themeToggle=document.getElementById("themeToggle");



if(themeToggle){



themeToggle.addEventListener("change",()=>{


if(themeToggle.checked){


document.body.style.background="#ffffff";

document.body.style.color="#000";


localStorage.setItem("theme","light");



}else{


document.body.style.background="#0b1120";

document.body.style.color="#fff";


localStorage.setItem("theme","dark");


}


});






// Save Theme


if(localStorage.getItem("theme")=="light"){


themeToggle.checked=true;


document.body.style.background="#ffffff";

document.body.style.color="#000";


}



}






// ================= Current Year =================


let year=document.querySelector("footer p:last-child");


if(year){


year.innerHTML=
"© "+new Date().getFullYear()+" Aadil Bhaijaan. All Rights Reserved.";


}
// ================= AI CHATBOT =================

const chatBtn = document.getElementById("chatBtn");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const botText = document.getElementById("botText");


// Open / Close Chatbot

if(chatBtn){

chatBtn.addEventListener("click",()=>{

if(chatBox.style.display==="block"){

chatBox.style.display="none";

}else{

chatBox.style.display="block";

}

});

}



// Chat Reply

if(sendBtn){

sendBtn.addEventListener("click",()=>{


let message=userInput.value.toLowerCase();



if(message.includes("name")){

botText.innerHTML=
"My creator is Aadil Bhaijaan 🤖";

}


else if(message.includes("skill")){

botText.innerHTML=
"Aadil knows HTML, CSS, JavaScript and C Programming.";

}


else if(message.includes("project")){

botText.innerHTML=
"Aadil has Portfolio, Calculator and Student Management projects.";

}


else if(message.includes("contact")){

botText.innerHTML=
"Go to Contact section to connect with Aadil.";

}


else{

botText.innerHTML=
"Sorry, I am still learning. Ask about Aadil's portfolio.";

}



userInput.value="";


});

}





// ================= CUSTOM CURSOR =================


const cursor=document.querySelector(".cursor");


document.addEventListener("mousemove",(e)=>{


if(cursor){

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

}


});