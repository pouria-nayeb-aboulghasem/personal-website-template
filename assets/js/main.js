const navMenu = document.querySelector("#nav-menu"),
    navClose = document.querySelector("#nav-close"),
    navOpen = document.querySelector("#nav-open"),
    navWrapper = document.querySelector("#nav-wrapper"),
    scrollTop = document.querySelector("#scroll-top");

if (navClose) {
    navClose.addEventListener("click", () => {
        deactiveMenu();
    });
}

if (navOpen) {
    navOpen.addEventListener("click", () => {
        navMenu.classList.add("nav__menu--active");
        navWrapper.classList.add("nav__wrapper--active");
        scrollTop.classList.add("scroll__top--deactive");
    });
}

function deactiveMenu() {
    navMenu.classList.remove("nav__menu--active");
    navWrapper.classList.remove("nav__wrapper--active");
    scrollTop.classList.remove("scroll__top--deactive");
}

const navLinks = document.querySelectorAll(".nav__link");

navLinks.forEach(navLink => {
    navLink.addEventListener("click", () => {
        deactiveMenu();
    });
});

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 56) {
        header.classList.add("active");
        scrollTop.classList.add("scroll__top--active");
    }
    else {
        header.classList.remove("active");
        scrollTop.classList.remove("scroll__top--active");
    }
});

// active links

const sections = document.querySelectorAll('[data-section]');

window.addEventListener('scroll', () => {
    let scrollDown = window.scrollY;

    sections.forEach(current => {
        let sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector(`.nav__menu a[href*=${sectionId}]`);

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('nav__link--active')
        } else {
            sectionsClass.classList.remove('nav__link--active')
        }
    })
});