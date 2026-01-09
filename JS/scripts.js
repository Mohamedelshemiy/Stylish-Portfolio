let navLink = document.querySelectorAll(".nav-item .nav-link")
// console.log(navLink);

navLink.forEach((navLink) => {
    navLink.addEventListener("click", function () {
        navLink.forEach((removeClass) => {
            removeClass.classList.remove("active");
        })
        navLink.classList.add("active");
    })
});



const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2
});

reveals.forEach(el => observer.observe(el));







let scrollToTop = document.querySelector(".scroll-to-top");
let masterHeadSection = document.querySelector(".master-head");

window.addEventListener("scroll", function () {
    //    console.log(window.scrollY);

    if (window.scrollY >= masterHeadSection.offsetHeight) {
        scrollToTop.style.display = "block";

    } else {
        // console.log("sorry");
        scrollToTop.style.display = "none";

    }
});


scrollToTop.addEventListener("click", function(){
    window.scrollTo(0,0)
})




// for (let index = 0; index < navLink.length; index++) {
//     navLink[index].addEventListener("click", function () {
//         // console.log(navLinks[index]);
//         for (let j = 0; j < navLink.length; j++) {
//             navLinks[j].classList.remove("active");
//         }
//         navLink[index].classList.add("active");

//     });
// }






































// (JS validate)
// (() => {

//     const form = document.getElementById('contactForm');
//     const status = document.getElementById('formStatus');

//     form.addEventListener('submit', function (event) {
//         event.preventDefault();

//         if (!form.checkValidity()) {
//             event.stopPropagation();
//             form.classList.add('was-validated');
//             return;
//         }

//         // لو validation تمام → نبعت الإيميل
//         sendEmail();
//     });
// })();
// (./JS validate)


