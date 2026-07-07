$(document).ready(function () {
  $("#menu").click(function () {
    $(this).toggleClass("fa-times");
    $(".navbar").toggleClass("nav-toggle");
  });

  $(window).on("scroll load", function () {
    $("#menu").removeClass("fa-times");
    $(".navbar").removeClass("nav-toggle");

    if (window.scrollY > 60) {
      document.querySelector("#scroll-top").classList.add("active");
    } else {
      document.querySelector("#scroll-top").classList.remove("active");
    }

    // scroll spy
    $("section").each(function () {
      let height = $(this).height();
      let offset = $(this).offset().top - 200;
      let top = $(window).scrollTop();
      let id = $(this).attr("id");

      if (top > offset && top < offset + height) {
        $(".navbar ul li a").removeClass("active");
        $(".navbar").find(`[href="#${id}"]`).addClass("active");
      }
    });
  });

  // smooth scrolling
  $('a[href*="#"]').on("click", function (e) {
    e.preventDefault();
    $("html, body").animate(
      {
        scrollTop: $($(this).attr("href")).offset().top,
      },
      500,
      "linear",
    );
  });

  // <!-- emailjs to mail contact form data -->
  $("#contact-form").submit(function (event) {
    emailjs.init("user_TTDmetQLYgWCLzHTDgqxm");

    emailjs
      .sendForm("contact_service", "template_contact", "#contact-form")
      .then(
        function (response) {
          console.log("SUCCESS!", response.status, response.text);
          document.getElementById("contact-form").reset();
          alert("Form Submitted Successfully");
        },
        function (error) {
          console.log("FAILED...", error);
          alert("Form Submission Failed! Try Again");
        },
      );
    event.preventDefault();
  });
  // <!-- emailjs to mail contact form data -->
});

document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") {
    document.title = "Portfolio | Jihen Daldoul";
    $("#favicon").attr("href", "assets/images/favicon.jpg");
  } else {
    document.title = "Portfolio | Jihen Daldoul";
    $("#favicon").attr("href", "assets/images/favicon.jpg");
  }
});

// <!-- typed js effect starts -->
// Typed.js effect
document.addEventListener("DOMContentLoaded", function () {

  new Typed(".typing-text", {
    strings: [
      "Web Developer",
      "UI/UX Designer",
      "Software Developer",
      "IT & Multimedia Graduate"
    ],
    typeSpeed: 100,
    backSpeed: 40,
    backDelay: 1000,
    loop: true
  });

});
// <!-- typed js effect ends -->

// ================= PROJECTS =================

function showProjects(projects) {

  const container = document.getElementById("projectsContainer");

  if (!container) {
    console.error("projectsContainer introuvable");
    return;
  }

  container.innerHTML = "";

  projects.forEach((project) => {

    const card = document.createElement("div");

    card.className = "project-card tilt";


    card.innerHTML = `
      <div class="project-img">
        <img src="${project.image}" alt="${project.name}">
      </div>

      <div class="project-content">

        <h3>${project.name}</h3>

        <p>${project.desc}</p>

        <div class="project-buttons">

          <button class="btn live-btn">
            Live Demo
          </button>


          <a href="${project.links.code}"
             target="_blank"
             class="btn">
             Code
          </a>

        </div>

      </div>
    `;


    container.appendChild(card);



    // Activation bouton Live Demo
    const live = card.querySelector(".live-btn");


    live.addEventListener("click", function(){

      if(project.images){

        openGallery(
          project.images,
          project.name
        );

      }
      else{

        alert("Aucune démo disponible");

      }

    });


  });



  // effet 3D
  if(typeof VanillaTilt !== "undefined"){

    VanillaTilt.init(
      document.querySelectorAll(".tilt"),
      {
        max:15,
        speed:400,
        glare:true,
        "max-glare":0.3
      }
    );

  }


}
// <!-- tilt js effect starts -->
/*VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
});*/
// <!-- tilt js effect ends -->

// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end

// disable developer mode
document.onkeydown = function (e) {
  if (e.keyCode == 123) {
    return false;
  }
  if (e.ctrlKey && e.shiftKey && e.keyCode == "I".charCodeAt(0)) {
    return false;
  }
  if (e.ctrlKey && e.shiftKey && e.keyCode == "C".charCodeAt(0)) {
    return false;
  }
  if (e.ctrlKey && e.shiftKey && e.keyCode == "J".charCodeAt(0)) {
    return false;
  }
  if (e.ctrlKey && e.keyCode == "U".charCodeAt(0)) {
    return false;
  }
};

// // Start of Tawk.to Live Chat
// var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
// (function () {
//     var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
//     s1.async = true;
//     s1.src = 'https://embed.tawk.to/60df10bf7f4b000ac03ab6a8/1f9jlirg6';
//     s1.charset = 'UTF-8';
//     s1.setAttribute('crossorigin', '*');
//     s0.parentNode.insertBefore(s1, s0);
// })();
// // End of Tawk.to Live Chat

/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
  origin: "top",
  distance: "80px",
  duration: 1000,
  reset: true,
});

/* SCROLL HOME */
srtop.reveal(".home .content h3", { delay: 200 });
srtop.reveal(".home .content p", { delay: 200 });
srtop.reveal(".home .content .btn", { delay: 200 });

srtop.reveal(".home .image", { delay: 400 });
srtop.reveal(".home .linkedin", { interval: 600 });
srtop.reveal(".home .github", { interval: 800 });
srtop.reveal(".home .twitter", { interval: 1000 });
srtop.reveal(".home .telegram", { interval: 600 });
srtop.reveal(".home .instagram", { interval: 600 });
srtop.reveal(".home .dev", { interval: 600 });

/* SCROLL ABOUT */
srtop.reveal(".about .content h3", { delay: 200 });
srtop.reveal(".about .content .tag", { delay: 200 });
srtop.reveal(".about .content p", { delay: 200 });
srtop.reveal(".about .content .box-container", { delay: 200 });
srtop.reveal(".about .content .resumebtn", { delay: 200 });

/* SCROLL SKILLS */
srtop.reveal(".skills .container", { interval: 200 });
srtop.reveal(".skills .container .bar", { delay: 400 });

/* SCROLL EDUCATION */
srtop.reveal(".education .box", { interval: 200 });

/* SCROLL PROJECTS */
srtop.reveal(".work .box", { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal(".experience .timeline", { delay: 400 });
srtop.reveal(".experience .timeline .container", { interval: 400 });

/* SCROLL CONTACT */
srtop.reveal(".contact .container", { delay: 400 });
srtop.reveal(".contact .container .form-group", { delay: 400 });
// ================= MODAL PORTFOLIO =================
let currentImages = []; // tableau des images du projet
let currentIndex = 0; // index de l'image affichée

function openModal(images) {
  currentImages = images;
  currentIndex = 0;
  document.getElementById("imgModal").style.display = "block";
  showImage(currentIndex);
}

function closeModal() {
  document.getElementById("imgModal").style.display = "none";
}

function showImage(index) {
  const modalImage = document.getElementById("modalImage");
  modalImage.src = currentImages[index];
}

function changeImage(direction) {
  currentIndex += direction;
  if (currentIndex < 0) {
    currentIndex = currentImages.length - 1; // retourne à la dernière
  } else if (currentIndex >= currentImages.length) {
    currentIndex = 0; // retourne à la première
  }
  showImage(currentIndex);
}

// Fermer en cliquant à l’extérieur
window.onclick = function (event) {
  const modal = document.getElementById("imgModal");
  if (event.target === modal) {
    closeModal();
  }
};

// Navigation clavier ← → Esc
document.addEventListener("keydown", function (event) {
  const modal = document.getElementById("imgModal");
  if (modal.style.display === "block") {
    if (event.key === "ArrowLeft") {
      changeImage(-1);
    } else if (event.key === "ArrowRight") {
      changeImage(1);
    } else if (event.key === "Escape") {
      closeModal();
    }
  }
});




function openGallery(images, title) {
  if (!images || images.length === 0) {
    alert("Pas d'images disponibles");
    return;
  }

  currentImages = images;
  currentIndex = 0;

  document.getElementById("galleryModal").style.display = "block";
  document.getElementById("galleryTitle").innerText = title;

  showImage();
}

function closeGallery() {
  document.getElementById("galleryModal").style.display = "none";
}

function showImage() {
  document.getElementById("galleryImage").src = currentImages[currentIndex];
}

function nextImage() {
  currentIndex = (currentIndex + 1) % currentImages.length;
  showImage();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  showImage();
}
