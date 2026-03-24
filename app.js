const burgerMenu = document.querySelector('.burger-menu');
const menuItems = document.querySelector('.menu-items');

burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    menuItems.classList.toggle('active');
});

const menuLinks = document.querySelectorAll('.menu-items a');
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
        menuItems.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (!menuItems.contains(e.target) && !burgerMenu.contains(e.target)) {
        burgerMenu.classList.remove('active');
        menuItems.classList.remove('active');
    }
});

let currentIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dots-container .dot');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        dots[i].classList.remove('active');
    });

    if (index >= slides.length) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = slides.length - 1;
    } else {
        currentIndex = index;
    }

    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
}

function changeSlide(direction) {
    showSlide(currentIndex + direction);
}

function currentSlide(index) {
    showSlide(index);
}

setInterval(() => {
    changeSlide(1);
}, 5000);

let tekushiySlide = 0;
const slayderi = document.querySelectorAll('.people');
const obsheeKolichestvo = slayderi.length;
const obertka = document.getElementById('sliderWrapper');
const tochki = document.querySelectorAll('.slider-dots .dot');
let intervalAvto;

function obnovitSlider() {
    obertka.style.transform = `translateX(-${tekushiySlide * 100}%)`;
    
    tochki.forEach((tochka, index) => {
        tochka.classList.toggle('active', index === tekushiySlide);
    });
}

function dvigatSlide(napravlenie) {
    tekushiySlide += napravlenie;
    
    if (tekushiySlide >= obsheeKolichestvo) {
        tekushiySlide = 0;
    } else if (tekushiySlide < 0) {
        tekushiySlide = obsheeKolichestvo - 1;
    }
    
    obnovitSlider();
    sbrosAvtoSlide();
}

function pereytiNaSlide(indeks) {
    tekushiySlide = indeks;
    obnovitSlider();
    sbrosAvtoSlide();
}

function avtoSlide() {
    tekushiySlide++;
    if (tekushiySlide >= obsheeKolichestvo) {
        tekushiySlide = 0;
    }
    obnovitSlider();
}

function zapustitAvtoSlide() {
    intervalAvto = setInterval(avtoSlide, 4000);
}

function sbrosAvtoSlide() {
    clearInterval(intervalAvto);
    zapustitAvtoSlide();
}

zapustitAvtoSlide();

const konteynerSlaydera = document.querySelector('#sliderWrapper').parentElement;
konteynerSlaydera.addEventListener('mouseenter', () => {
    clearInterval(intervalAvto);
});

konteynerSlaydera.addEventListener('mouseleave', () => {
    zapustitAvtoSlide();
});