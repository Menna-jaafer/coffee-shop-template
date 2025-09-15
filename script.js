let openNav = document.querySelector("#menu-open-button");
let closeNav = document.querySelector("#menu-close-button");
openNav.addEventListener("click", ()=>{
    document.body.classList.toggle("show-mobile-menu");
})
closeNav.addEventListener("click", ()=>{
    openNav.click();
})

const swiper = new Swiper('.swiper', {
  loop: true,
  grabCursor:true,
  spaceBetween:25,
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints:{
    0:{
        slidesPerView:1
    },
     767:{
        slidesPerView:2
    },
     1024:{
        slidesPerView:3
    }
  }
});