/*====================================================
            ZAS EXOTICS | script.js
====================================================*/


// ==============================
// LOADER
// ==============================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (loader) {

        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";

        }, 2500);

    }

});


// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.querySelector(".menu");
const navMenu = document.querySelector("nav ul");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navMenu.classList.toggle("active");

    });

}


// ==============================
// CLOSE MENU AFTER CLICK
// ==============================

document.querySelectorAll("nav ul li a").forEach(link=>{

    link.addEventListener("click",()=>{

        navMenu.classList.remove("active");

    });

});


// ==============================
// NAVBAR SCROLL EFFECT
// ==============================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>60){

        header.style.background="rgba(0,0,0,.90)";
        header.style.boxShadow="0 10px 30px rgba(0,0,0,.45)";

    }

    else{

        header.style.background="rgba(0,0,0,.45)";
        header.style.boxShadow="none";

    }

});


// ==============================
// SCROLL TO TOP
// ==============================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};


// ==============================
// BUTTON RIPPLE EFFECT
// ==============================

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("mousemove",(e)=>{

const x=e.offsetX;
const y=e.offsetY;

button.style.setProperty("--x",x+"px");
button.style.setProperty("--y",y+"px");

});

});


// ==============================
// SCROLL REVEAL
// ==============================

const reveal=()=>{

const reveals=document.querySelectorAll(

".box,.company-card,.stat-box,.experience-content,.cta-content"

);

reveals.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<window.innerHeight-100){

item.style.opacity="1";
item.style.transform="translateY(0)";

}

});

};

window.addEventListener("scroll",reveal);

reveal();


// ==============================
// INITIAL STATE
// ==============================

document.querySelectorAll(

".box,.company-card,.stat-box,.experience-content,.cta-content"

).forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(80px)";

item.style.transition="1s";

});


// ==============================
// PREMIUM CURSOR
// ==============================

const cursor=document.createElement("div");

cursor.className="luxCursor";

document.body.appendChild(cursor);

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});


// ==============================
// CURSOR HOVER
// ==============================

document.querySelectorAll("a,.btn,.company-card").forEach(el=>{

el.addEventListener("mouseenter",()=>{

cursor.style.transform="translate(-50%,-50%) scale(2)";

cursor.style.background="rgba(212,175,55,.25)";

});

el.addEventListener("mouseleave",()=>{

cursor.style.transform="translate(-50%,-50%) scale(1)";

cursor.style.background="transparent";

});

});


// ==============================
// CREATE STARS
// ==============================

for(let i=0;i<35;i++){

let star=document.createElement("span");

star.classList.add("star");

document.body.appendChild(star);

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*5+"s";

}


// ==============================
// PARALLAX HERO
// ==============================

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero");

let value=window.scrollY;

if(hero){

hero.style.backgroundPositionY=value*0.5+"px";

}

});


// ==============================
// LOGO ROTATION
// ==============================

const logo=document.querySelector(".logo img");

if(logo){

setInterval(()=>{

logo.style.transform="rotate(360deg)";

setTimeout(()=>{

logo.style.transform="rotate(0deg)";

},1000);

},10000);

}


// ==============================
// BUGATTI GLOW
// ==============================

const bug=document.querySelector(".bugatti-card");

if(bug){

bug.addEventListener("mousemove",(e)=>{

const x=e.offsetX;
const y=e.offsetY;

bug.style.background=

`radial-gradient(circle at ${x}px ${y}px,
rgba(212,175,55,.20),
#111 65%)`;

});

bug.addEventListener("mouseleave",()=>{

bug.style.background=

"linear-gradient(145deg,#0a0a0a,#151515)";

});

}


// ==============================
// FLOATING ANIMATION
// ==============================

document.querySelectorAll(".company-card img").forEach((img,index)=>{

setInterval(()=>{

img.style.transform="translateY(-8px)";

setTimeout(()=>{

img.style.transform="translateY(0px)";

},900);

},2500+(index*250));

});


// ==============================
// END
// ==============================
