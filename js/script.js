/*==========================================
        HOTEL PREMIER
        script.js - Part 1
==========================================*/

/*==========================================
            PAGE LOADER
==========================================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (loader) {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

        setTimeout(() => {

            loader.style.display = "none";

        }, 600);

    }

    /* AOS */

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 900,
            once: true,
            offset: 100,
            easing: "ease-in-out"

        });

    }

});


/*==========================================
        MOBILE NAVIGATION
==========================================*/

const hamburger = document.querySelector(".hamburger");

const navMenu = document.querySelector(".nav-links");

if (hamburger && navMenu) {

    hamburger.addEventListener("click", () => {

        hamburger.classList.toggle("active");

        navMenu.classList.toggle("active");

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            hamburger.classList.remove("active");

            navMenu.classList.remove("active");

        });

    });

}


/*==========================================
            STICKY HEADER
==========================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});


/*==========================================
            SMOOTH SCROLL
==========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
/*==========================================
        SCRIPT.JS - PART 2
==========================================*/


/*==========================================
        SCROLL PROGRESS BAR
==========================================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    if(progressBar){

        progressBar.style.width = progress + "%";

    }

});


/*==========================================
        BACK TO TOP BUTTON
==========================================*/

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    if(!backToTop) return;

    if(window.scrollY > 400){

        backToTop.classList.add("show");

    }

    else{

        backToTop.classList.remove("show");

    }

});


if(backToTop){

    backToTop.addEventListener("click",(e)=>{

        e.preventDefault();

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}


/*==========================================
        COUNTER ANIMATION
==========================================*/

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function startCounters(){

    counters.forEach(counter=>{

        const target = +counter.dataset.target;

        let count = 0;

        const increment = target / 120;

        function updateCounter(){

            count += increment;

            if(count < target){

                counter.innerText = Math.floor(count);

                requestAnimationFrame(updateCounter);

            }

            else{

                counter.innerText = target.toLocaleString();

            }

        }

        updateCounter();

    });

}


window.addEventListener("scroll",()=>{

    if(counterStarted) return;

    const statsSection = document.querySelector(".stats");

    if(!statsSection) return;

    const position = statsSection.getBoundingClientRect().top;

    if(position < window.innerHeight - 100){

        counterStarted = true;

        startCounters();

    }

});


/*==========================================
        ACTIVE NAV LINK
==========================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});
/*==========================================
        SCRIPT.JS - PART 3
==========================================*/


/*==========================================
        TESTIMONIAL SLIDER
==========================================*/

const testimonials = document.querySelectorAll(".testimonial-card");

const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index){

    testimonials.forEach((card)=>{

        card.classList.remove("active");

    });

    dots.forEach((dot)=>{

        dot.classList.remove("active");

    });

    testimonials[index].classList.add("active");

    dots[index].classList.add("active");

}

function nextSlide(){

    currentSlide++;

    if(currentSlide >= testimonials.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

if(testimonials.length > 0){

    setInterval(nextSlide,5000);

}

dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        currentSlide = index;

        showSlide(currentSlide);

    });

});


/*==========================================
        NAVBAR SCROLL EFFECT
==========================================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(!navbar) return;

    if(window.scrollY > 60){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

});


/*==========================================
        FLOATING BUTTON EFFECT
==========================================*/

const floatingButtons = document.querySelectorAll(

".call-btn, .whatsapp-btn"

);

floatingButtons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform = "scale(1.12)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform = "";

    });

});


/*==========================================
        HERO BUTTON RIPPLE
==========================================*/

const buttons = document.querySelectorAll(

".btn-primary, .btn-secondary"

);

buttons.forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        ripple.style.width = ripple.style.height = "20px";

        ripple.style.position = "absolute";

        ripple.style.borderRadius = "50%";

        ripple.style.background =

        "rgba(255,255,255,.4)";

        ripple.style.left =

        (e.clientX - rect.left - 10) + "px";

        ripple.style.top =

        (e.clientY - rect.top - 10) + "px";

        ripple.style.pointerEvents = "none";

        ripple.style.animation =

        "ripple .6s linear";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});


/*==========================================
        RIPPLE KEYFRAME
==========================================*/

const style = document.createElement("style");

style.innerHTML = `

@keyframes ripple{

0%{

transform:scale(0);

opacity:1;

}

100%{

transform:scale(15);

opacity:0;

}

}

.btn-primary,

.btn-secondary{

position:relative;

overflow:hidden;

}

`;

document.head.appendChild(style);
/*==========================================
        SCRIPT.JS - PART 4
==========================================*/


/*==========================================
        GALLERY HOVER EFFECT
==========================================*/

const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach(item=>{

    item.addEventListener("mousemove",(e)=>{

        const rect = item.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        item.style.transformOrigin = `${x}px ${y}px`;

    });

});


/*==========================================
        NEWSLETTER FORM
==========================================*/

const newsletterForm = document.querySelector(".footer-newsletter form");

if(newsletterForm){

    newsletterForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const email = newsletterForm.querySelector("input").value.trim();

        if(email === ""){

            alert("Please enter your email address.");

            return;

        }

        alert("Thank you for subscribing!");

        newsletterForm.reset();

    });

}


/*==========================================
        CONTACT BUTTON HOVER
==========================================*/

const infoCards = document.querySelectorAll(".info-box");

infoCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = "";

    });

});


/*==========================================
        IMAGE LAZY ANIMATION
==========================================*/

const images = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform = "scale(1)";

            imageObserver.unobserve(entry.target);

        }

    });

},{
    threshold:0.15
});

images.forEach(img=>{

    img.style.opacity = "0";

    img.style.transform = "scale(.96)";

    img.style.transition = ".8s ease";

    imageObserver.observe(img);

});


/*==========================================
        CURRENT YEAR
==========================================*/

const yearElement = document.querySelector(".current-year");

if(yearElement){

    yearElement.textContent = new Date().getFullYear();

}


/*==========================================
        CONSOLE MESSAGE
==========================================*/

console.log(

"%cHotel Premier Website\nDesigned by Infity Web Works",

"color:#D4AF37;font-size:16px;font-weight:bold;"

);


/*==========================================
        END OF SCRIPT
==========================================*/