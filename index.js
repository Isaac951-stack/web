// const text = ["a Frontend Developer", "an IT Technician", "a Database Administrator"];

// let i=0,j=0, currentText="",isDeleting=false;

// const typing=document.getElementById("typing");

// function type(){
//     if(i<text.length){
//         if(!isDeleting && j<=text[i].length) currentText=text[i].substring(0,j++);
//         if(isDeleting && j >= 0)currentText=text[i].substring(0,j--);
//         typing.innerHTML=currentText;
//         if(j===text[i].length)isDeleting=true;
//         if(j===0){isDeleting=false;i++;}
//     }
//     setTimeout(type,200);

// }
// type();

const words = ["StartupApp", "Your Solution", "Digital Future"];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

  const currentWord = words[wordIndex];

  // Typing
  if (!isDeleting) {
    typing.textContent = currentWord.substring(0, charIndex++);
  } 
  // Deleting
  else {
    typing.textContent = currentWord.substring(0, charIndex--);
  }

  let speed = 120;

  // When word finished typing
  if (!isDeleting && charIndex === currentWord.length + 1) {
    speed = 1500;          // pause at full word
    isDeleting = true;
  }

  // When word deleted
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex++;
    speed = 500;

    // LOOP FOREVER 🔁
    if (wordIndex === words.length) {
      wordIndex = 0;
    }
  }

  setTimeout(typeEffect, speed);
}

// start animation
typeEffect();

const navbar = document.querySelector('.head');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "#222";
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
  } else {
    navbar.style.backgroundColor = "#333";
    navbar.style.boxShadow = "none";
  }
});