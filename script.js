
// ======================================
// TEEMOTLEY SHORTLET
// WEBSITE INTERACTIONS
// ======================================

// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});


// ======================================
// SCROLL REVEAL ANIMATIONS
// ======================================

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    } else {
      entry.target.classList.remove("visible");
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


// ======================================
// APARTMENT DETAILS POPUP
// ======================================

const modal = document.getElementById("apartmentModal");
const modalDetails = document.getElementById("modalDetails");
const modalClose = document.getElementById("modalClose");

const apartmentCards = document.querySelectorAll(".apartment-card");

apartmentCards.forEach(card => {

  const button = card.querySelector(".details-button");

  button.addEventListener("click", (event) => {
    event.stopPropagation();

    const type = card.dataset.type;
    const price = Number(card.dataset.price);
    const location = card.dataset.location;
    const beds = card.dataset.beds;
    const description = card.dataset.description;
    const image = card.dataset.image;

    const formattedPrice = new Intl.NumberFormat("en-NG").format(price);

    modalDetails.innerHTML = `
      <img class="modal-image" src="${image}" alt="${type}">

      <div class="modal-body">

        <span class="section-label">TEEMOTLEY SHORTLET</span>

        <h2>${type}</h2>

        <p>📍 ${location}</p>

        <p>🛏 ${beds} &nbsp; | &nbsp; ✦ Premium Comfort</p>

        <p>${description}</p>

        <h3 class="modal-price">
          ₦${formattedPrice}
          <small style="font-size:13px;font-weight:400;color:#777">
            / night
          </small>
        </h3>

        <p>Contact us to check availability and reserve this apartment.</p>

        <a href="#booking" class="modal-book" id="modalBook">
          Book This Apartment →
        </a>

      </div>
    `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";

    document.getElementById("modalBook").addEventListener("click", () => {
      modal.classList.remove("active");
      document.body.style.overflow = "";
      document.getElementById("searchType").value = type;
      document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
      });
    });

  });

});


// CLOSE POPUP

function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});


// ======================================
// BOOKING SEARCH
// ======================================

const searchForm = document.getElementById("searchForm");
const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

const today = new Date();
const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

checkIn.min = todayString;
checkOut.min = todayString;

checkIn.addEventListener("change", () => {
  checkOut.min = checkIn.value;

  if (checkOut.value && checkOut.value <= checkIn.value) {
    checkOut.value = "";
  }
});

searchForm.addEventListener("submit", event => {
  event.preventDefault();

  const arrival = checkIn.value;
  const departure = checkOut.value;
  const type = document.getElementById("searchType").value;

  if (!arrival || !departure) {
    alert("Please select your check-in and check-out dates.");
    return;
  }

  if (departure <= arrival) {
    alert("Check-out must be after check-in.");
    return;
  }

  const matchingCards = [];

  apartmentCards.forEach(card => {
    const matches = !type || card.dataset.type === type;

    card.style.display = matches ? "block" : "none";

    if (matches) {
      matchingCards.push(card);
    }
  });

  document.getElementById("apartments").scrollIntoView({
    behavior: "smooth"
  });

  if (matchingCards.length === 0) {
    alert("No matching apartments found.");
  }
});


// ======================================
// HEADER SCROLL EFFECT
// ======================================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.style.boxShadow = "0 5px 25px rgba(0,0,0,.18)";
  } else {
    header.style.boxShadow = "none";
  }
});


// ======================================
// IMAGE FALLBACK
// ======================================

document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.style.background = "#e5e1d7";
    img.alt = "Apartment image temporarily unavailable";
  });
});

console.log("TEEMOTLEY SHORTLET website loaded successfully!");
