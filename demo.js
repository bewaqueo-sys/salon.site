/* ================================= */
/* SCROLL REVEAL */
/* ================================= */

const revealItems =
document.querySelectorAll(".reveal");

function revealOnScroll(){

    revealItems.forEach((item)=>{

        const top =
        item.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            item.classList.add("show");

        }

    });

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

/* ================================= */
/* BOOK BUTTON */
/* PART 1 PLACEHOLDER */
/* ================================= */

document
.querySelectorAll(".book-btn")
.forEach((button)=>{

    button.addEventListener(
    "click",
    ()=>{

        alert(
        "Contact section will be added in Part 7."
        );

    });

});








/* ================================= */
/* MORE SERVICES TOGGLE */
/* ================================= */

const moreServicesButton =
document.querySelector(
".more-services-btn"
);

const extraServices =
document.querySelector(
".extra-services"
);

if(moreServicesButton){

    moreServicesButton.addEventListener(
    "click",
    ()=>{

        extraServices.classList.toggle(
        "active"
        );

        if(
            extraServices.classList.contains(
            "active"
            )
        ){

            moreServicesButton.innerText =
            "Show Less";

        }
        else{

            moreServicesButton.innerText =
            "View More Services";

        }

    }
    );

}













/* ================================= */
/* PACKAGE CARD HOVER ENHANCEMENT */
/* ================================= */

const packageCards =
document.querySelectorAll(".package-card");

packageCards.forEach((card)=>{

    card.addEventListener("mouseenter",()=>{

        card.style.boxShadow =
        "0 20px 50px rgba(212,175,55,0.15)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.boxShadow =
        "none";

    });

});



/* ================================= */
/* GALLERY SEE MORE */
/* ================================= */

const galleryButton =
document.querySelector(
".gallery-toggle-btn"
);

const hiddenGalleryImages =
document.querySelectorAll(
".hidden-gallery"
);

let galleryOpen = false;

if(galleryButton){

    galleryButton.addEventListener(
    "click",
    ()=>{

        galleryOpen = !galleryOpen;

        hiddenGalleryImages.forEach(
        (image)=>{

            image.classList.toggle(
            "show"
            );

        });

        galleryButton.textContent =
        galleryOpen
        ? "Show Less"
        : "See More";

    }
    );

}

/* ================================= */
/* ACTIVE IMAGE EFFECT */
/* ================================= */

const galleryImages =
document.querySelectorAll(
".gallery-image"
);

galleryImages.forEach((image)=>{

    image.addEventListener(
    "click",
    ()=>{

        galleryImages.forEach(
        (item)=>{

            item.classList.remove(
            "active-image"
            );

        });

        image.classList.add(
        "active-image"
        );

    }
    );

});






/* ================================= */
/* REVIEW SLIDER */
/* ================================= */

let currentReview = 0;

let reviews =
document.querySelectorAll(
".testimonial-card"
);

function showReview(index){

    reviews.forEach((review)=>{

        review.classList.remove(
        "active-review"
        );

    });

    reviews[index].classList.add(
    "active-review"
    );

}

setInterval(()=>{

    currentReview++;

    if(
        currentReview >= reviews.length
    ){
        currentReview = 0;
    }

    showReview(currentReview);

},2000);

/* ================================= */
/* SEE MORE REVIEWS */
/* ================================= */

const reviewButton =
document.querySelector(
".review-toggle-btn"
);

const hiddenReviews =
document.querySelectorAll(
".extra-review"
);

let reviewExpanded = false;

reviewButton.addEventListener(
"click",
()=>{

    reviewExpanded =
    !reviewExpanded;

    hiddenReviews.forEach((item)=>{

        item.style.display =
        reviewExpanded
        ? "block"
        : "";

    });

    reviews =
    document.querySelectorAll(
    ".testimonial-card"
    );

    reviewButton.textContent =
    reviewExpanded
    ? "Show Less Reviews"
    : "See More Reviews";

});









/* ================================================= */
/* EMAILJS SETTINGS START */
/* ================================================= */

emailjs.init(
"EltrAxan5ySYEXhjc"
);

/* ================================================= */
/* EMAILJS SETTINGS END */
/* ================================================= */

const contactForm =
document.getElementById(
"contactForm"
);

const submitBtn =
document.getElementById(
"submitBtn"
);

const formStatus =
document.getElementById(
"formStatus"
);

contactForm.addEventListener(
"submit",
function(e){

    e.preventDefault();

    const name =
    document.getElementById(
    "name"
    ).value.trim();

    const email =
    document.getElementById(
    "email"
    ).value.trim();

    const phone =
    document.getElementById(
    "phone"
    ).value.trim();

    const message =
    document.getElementById(
    "message"
    ).value.trim();

    if(
        !name ||
        !email ||
        !phone ||
        !message
    ){

        formStatus.textContent =
        "Please fill all fields.";

        return;
    }

    submitBtn.disabled = true;

    submitBtn.textContent =
    "Sending...";

    formStatus.textContent = "";

    emailjs.send(
        "service_jd8y8jg",
        "template_kkwno5d",
        {
            from_name:name,
            from_email:email,
            phone:phone,
            message:message
        }
    )

    .then(()=>{

        formStatus.textContent =
        "Appointment request sent successfully.";

        formStatus.style.color =
        "#8fff8f";

        contactForm.reset();

    })

    .catch(()=>{

        formStatus.textContent =
        "Failed to send. Please try again.";

        formStatus.style.color =
        "#ff8c8c";

    })

    .finally(()=>{

        submitBtn.disabled = false;

        submitBtn.textContent =
        "Send Message";

    });

});