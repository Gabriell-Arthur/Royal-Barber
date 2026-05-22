/*====================*/
/* MENU MOBILE */
/*====================*/

const menuToggle =
document.getElementById('menu-toggle');

const navbar =
document.getElementById('navbar');

menuToggle.addEventListener(
'click',
() => {

  navbar.classList.toggle('active');

  if(navbar.classList.contains('active')){

    menuToggle.innerHTML =
    '<i class="fa-solid fa-xmark"></i>';

  }else{

    menuToggle.innerHTML =
    '<i class="fa-solid fa-bars"></i>';
  }

});

/*====================*/
/* FECHAR MENU AO CLICAR */
/*====================*/

const navLinks =
document.querySelectorAll('.nav-link');

navLinks.forEach((link) => {

  link.addEventListener(
  'click',
  () => {

    navbar.classList.remove('active');

    menuToggle.innerHTML =
    '<i class="fa-solid fa-bars"></i>';

  });

});

/*====================*/
/* HEADER EFEITO */
/*====================*/

const header =
document.getElementById('header');

window.addEventListener(
'scroll',
() => {

  if(window.scrollY > 50){

    header.classList.add('active');

  }else{

    header.classList.remove('active');
  }

});

/*====================*/
/* SCROLL REVEAL */
/*====================*/

const revealElements =
document.querySelectorAll(

  '.service-card, \
   .about-image, \
   .about-content, \
   .gallery-item, \
   .team-card, \
   .review-card, \
   .booking-content, \
   .booking-form, \
   .contact-card'

);

revealElements.forEach((element) => {

  element.classList.add('reveal');

});

function revealOnScroll(){

  const triggerBottom =
  window.innerHeight * 0.85;

  revealElements.forEach((element,index) => {

    const elementTop =
    element.getBoundingClientRect().top;

    if(elementTop < triggerBottom){

      setTimeout(() => {

        element.classList.add('active');

      }, index * 100);

    }

  });

}

window.addEventListener(
'scroll',
revealOnScroll
);

revealOnScroll();

/*====================*/
/* HERO PARALLAX */
/*====================*/

const hero =
document.querySelector('.hero');

window.addEventListener(
'mousemove',
(e) => {

  const x =
  (window.innerWidth - e.pageX * 2) / 100;

  const y =
  (window.innerHeight - e.pageY * 2) / 100;

  hero.style.backgroundPosition =
  `${x}px ${y}px`;

});

/*====================*/
/* ACTIVE MENU */
/*====================*/

const sections =
document.querySelectorAll('section');

function activeMenu(){

  let current = '';

  sections.forEach((section) => {

    const sectionTop =
    section.offsetTop;

    if(pageYOffset >= sectionTop - 200){

      current = section.getAttribute('id');

    }

  });

  navLinks.forEach((link) => {

    link.classList.remove('active');

    if(
      link.getAttribute('href')
      .includes(current)
    ){

      link.classList.add('active');

    }

  });

}

window.addEventListener(
'scroll',
activeMenu
);

/*====================*/
/* EFEITO 3D CARDS */
/*====================*/

const cards =
document.querySelectorAll(

  '.service-card, \
   .team-card, \
   .review-card'

);

cards.forEach((card) => {

  card.addEventListener(
  'mousemove',
  (e) => {

    const rect =
    card.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const centerX =
    rect.width / 2;

    const centerY =
    rect.height / 2;

    const rotateX =
    ((y - centerY) / 18);

    const rotateY =
    ((centerX - x) / 18);

    card.style.transform =

    `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-10px)
    `;

  });

  card.addEventListener(
  'mouseleave',
  () => {

    card.style.transform =

    `
      perspective(1000px)
      rotateX(0)
      rotateY(0)
      translateY(0)
    `;

  });

});

/*====================*/
/* SCROLL SUAVE */
/*====================*/

document.querySelectorAll(
'a[href^="#"]'
).forEach((anchor) => {

  anchor.addEventListener(
  'click',
  function(e){

    e.preventDefault();

    const target =
    document.querySelector(
      this.getAttribute('href')
    );

    target.scrollIntoView({

      behavior:'smooth'

    });

  });

});

/*====================*/
/* CURSOR PERSONALIZADO */
/*====================*/

const cursor =
document.createElement('div');

cursor.classList.add('custom-cursor');

document.body.appendChild(cursor);

window.addEventListener(
'mousemove',
(e) => {

  cursor.style.left =
  e.clientX + 'px';

  cursor.style.top =
  e.clientY + 'px';

});

/*====================*/
/* HOVER CURSOR */
/*====================*/

const hoverItems =
document.querySelectorAll(

  'a, button, .service-card, .team-card'

);

hoverItems.forEach((item) => {

  item.addEventListener(
  'mouseenter',
  () => {

    cursor.classList.add('active');

  });

  item.addEventListener(
  'mouseleave',
  () => {

    cursor.classList.remove('active');

  });

});

/*====================*/
/* LOADER */
/*====================*/

const loader =
document.createElement('div');

loader.classList.add('loader');

loader.innerHTML =

`
  <div class="loader-logo">
    Royal Barber
  </div>
`;

document.body.appendChild(loader);

window.addEventListener(
'load',
() => {

  setTimeout(() => {

    loader.classList.add('hide');

  },1800);

});

/*====================*/
/* SCROLL TOP BUTTON */
/*====================*/

const scrollTop =
document.createElement('div');

scrollTop.classList.add('scroll-top');

scrollTop.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(scrollTop);

window.addEventListener(
'scroll',
() => {

  if(window.scrollY > 500){

    scrollTop.classList.add('show');

  }else{

    scrollTop.classList.remove('show');

  }

});

scrollTop.addEventListener(
'click',
() => {

  window.scrollTo({

    top:0,
    behavior:'smooth'

  });

});

/*====================*/
/* TEXTO DIGITANDO */
/*====================*/

const subtitle =
document.querySelector(
'.hero-subtitle'
);

const text =
'Premium Barber Experience';

subtitle.innerHTML = '';

let index = 0;

function typingEffect(){

  if(index < text.length){

    subtitle.innerHTML +=
    text.charAt(index);

    index++;

    setTimeout(
      typingEffect,
      70
    );

  }

}

typingEffect();

/*====================*/
/* PARTICULAS */
/*====================*/

for(let i = 0; i < 15; i++){

  const particle =
  document.createElement('span');

  particle.classList.add(
  'particle'
  );

  document.body.appendChild(
  particle
  );

  particle.style.left =
  Math.random() * 100 + 'vw';

  particle.style.animationDuration =
  5 + Math.random() * 10 + 's';

  particle.style.opacity =
  Math.random();

}

/*====================*/
/* FORM FAKE */
/*====================*/

const bookingForm =
document.querySelector(
'.booking-form'
);

bookingForm.addEventListener(
'submit',
(e) => {

  e.preventDefault();

  alert(
  'Agendamento enviado com sucesso!'
  );

  bookingForm.reset();

});