/**
 * Dilim Ogakwu Portfolio - Main JavaScript
 * Handles project rendering, category filtering, lightbox modal, and UI interactions
 * All media is loaded exclusively from local assets directory.
 */

// Complete Portfolio Projects Dataset - Loaded directly from local assets
const portfolioData = [
  {
    id: 27,
    title: "DOOMSCROLLERS Skate Ad",
    category: "3D",
    year: "2026",
    type: "video",
    file: "DLM Skate Ad.mp4",
    src: "assets/videos/DLM Skate Ad.mp4",
    description: "A 3D animated skatepark ad for the DOOMSCROLLERS rhythm game."
  },
  {
    id: 1,
    title: "Fittrack Ad",
    category: "3D",
    year: "2024",
    type: "video",
    file: "Fittrack Ad V2.mp4",
    src: "assets/videos/Fittrack Ad V2.mp4",
    description: "An ad for a watch brand, showcasing its design. Made in Blender."
  },
  {
    id: 18,
    title: "DLM! DJ Animation",
    category: "3D",
    year: "2025",
    type: "video",
    file: "DJ scene13mb.mp4",
    src: "assets/videos/DJ scene13mb.mp4",
    description: "A 3D animation of a DLM! (DJ) performing at a party. Modelled, animated and set designed by me in Blender."
  },
  {
    id: 23,
    title: "Music visualizer",
    category: "Motion Graphics",
    year: "2026",
    type: "video",
    file: "Lockup! Web optimized.mp4",
    src: "assets/videos/Lockup! Web optimized.mp4",
    description: "A fun Pinkpanthress inspired visualizer. Made in After Effects."
  },
  {
    id: 20,
    title: "Adhesus Phone Skins",
    category: "Motion Graphics",
    year: "2025",
    type: "video",
    file: "Phone Spread 1080 by 1350.mp4",
    src: "assets/videos/Phone Spread 1080 by 1350.mp4",
    description: "Graphics for Adhesus, showcasing their light and dark Phone skins. Made with Photoshop and Blender."
  },
  {
    id: 22,
    title: "DanceFloor",
    category: "3D",
    year: "2026",
    type: "video",
    file: "DanceFloor BTS.mp4",
    src: "assets/videos/DanceFloor BTS.mp4",
    description: "Level design made in Blender and After Effects. Shown from wireframe and clay through render and compositing to the final loop."
  },

  {
    id: 24,
    title: "DOOMSCROLLERS",
    category: "Graphic Design",
    year: "2026",
    type: "image",
    file: "Game interface.png",
    src: "assets/images/Game interface.png",
    description: "Designed the interface and gameplay for a rhythm game"
  },
  {
    id: 25,
    title: "Nescafe Commission",
    category: "Motion Graphics",
    year: "2026",
    type: "video",
    file: "Nescafe Airtime Example.mp4",
    src: "assets/videos/Nescafe Airtime Example.mp4",
    description: "A promotional motion graphics advertisement for Nescafe Airtime. Made in After Effects."
  },
  {
    id: 26,
    title: "El Padrino Logo Animation",
    category: "Motion Graphics",
    year: "2026",
    type: "video",
    file: "El Padrino Logo Anim.mp4",
    src: "assets/videos/El Padrino Logo Anim.mp4",
    description: "A sleek logo animation for El Padrino. Made in After Effects."
  },
  {
    id: 21,
    title: "Now Playing",
    category: "Motion Graphics",
    year: "2026",
    type: "video",
    file: "Dlm2 Doomscrollers.mp4",
    src: "assets/videos/Dlm2 Doomscrollers.mp4",
    description: "Designed the graphics for music campaigns DOOMSCROLLERS. Made in After effects."
  },
  {
    id: 2,
    title: "Adventure Time",
    category: "3D",
    year: "2025",
    type: "video",
    file: "Adventure Time 12fps.mp4",
    src: "assets/videos/Adventure Time 12fps.mp4",
    description: "A 3D scene inspired by the Adventure Time series. Made with Blender."
  },
  {
    id: 9,
    title: "Lord's Achievers Award",
    category: "3D",
    year: "2024",
    type: "video",
    file: "Lord's achievers.mp4",
    src: "assets/videos/Lord's achievers.mp4",
    description: "3D trophy and background design for an award ceremony. Made with After Effects."
  },
  {
    id: 3,
    title: "FJJ",
    category: "3D",
    year: "2023",
    type: "image",
    file: "Y2k 4.jpg",
    src: "assets/images/Y2k 4.jpg",
    description: "Logo design for a clothing brand."
  },
  {
    id: 17,
    title: "Audio Jungle",
    category: "3D",
    year: "2025",
    type: "image",
    file: "CDJ scene.png",
    src: "assets/images/CDJ scene.png",
    description: "Modeled Music equipment and did the environment design."
  },
  {
    id: 4,
    title: "Tv Wall",
    category: "3D",
    year: "2025",
    type: "video",
    file: "LoadingLowQual.mp4",
    src: "assets/videos/LoadingLowQual.mp4",
    description: "TV wall design with dynamic screen."
  },
  {
    id: 5,
    title: "Stormtrooper and Qbert",
    category: "Digital Art",
    year: "2024",
    type: "video",
    file: "Stormtrooper and Qbert.mp4",
    src: "assets/videos/Stormtrooper and Qbert.mp4",
    description: "A lone stormtrooper and Qbert in a surreal landscape."
  },
  {
    id: 6,
    title: "Ghost Bunny",
    category: "3D",
    year: "2023",
    type: "video",
    file: "Ghost Bunny.mp4",
    src: "assets/videos/Ghost Bunny.mp4",
    description: "Ghost Bunny, an original character design."
  },
  {
    id: 8,
    title: "TRACE Live with Fireboy",
    category: "Motion Graphics",
    year: "2023",
    type: "video",
    file: "Fireboy 34.mp4",
    src: "assets/videos/Fireboy 34.mp4",
    description: "Motion graphics for a live performance."
  },
  {
    id: 11,
    title: "Event Teaser",
    category: "3D",
    year: "2025",
    type: "video",
    file: "Event Signboard Teaser.mp4",
    src: "assets/videos/Event Signboard Teaser.mp4",
    description: "A teaser video for LIVE MIX, a daytime event. Blends a 3D signboard with 2D backgrounds and text."
  },
  {
    id: 12,
    title: "Bet9ja Top 10",
    category: "Graphic Design",
    year: "2023",
    type: "image",
    file: "Bet9ja Top 10.jpg",
    src: "assets/images/Bet9ja Top 10.jpg",
    description: "A graphic for a top 10 programming on a tv station."
  },
  {
    id: 13,
    title: "Glenfiddich",
    category: "Motion Graphics",
    year: "2024",
    type: "video",
    file: "Glenfiddich.mp4",
    src: "assets/videos/Glenfiddich.mp4",
    description: "A motion graphics piece for a Glenfiddich campaign."
  },
  {
    id: 14,
    title: "Stages of Construction",
    category: "Motion Graphics",
    year: "2024",
    type: "video",
    file: "Stages of Contruction infographic - Nestoil.mp4",
    src: "assets/videos/Stages of Contruction infographic - Nestoil.mp4",
    description: "An infographic animation showing the stages of construction for Nestoil."
  },
  {
    id: 15,
    title: "Trace Live with Johnny Drille",
    category: "Motion Graphics",
    year: "2025",
    type: "video",
    file: "Trace Live with Johnny Drille.mp4",
    src: "assets/videos/Trace Live with Johnny Drille.mp4",
    description: "Motion graphics for a live performance with Johnny Drille."
  },
  {
    id: 16,
    title: "Trace Live with Ruger",
    category: "Digital Art",
    year: "2025",
    type: "image",
    file: "Trace Live Ruger.jpg",
    src: "assets/images/Trace Live Ruger.jpg",
    description: "Motion graphics for a live performance with RUGER."
  },
  {
    id: 19,
    title: "Music Visualizer",
    category: "Motion Graphics",
    year: "2025",
    type: "video",
    file: "These Days Visualizer.mp4",
    src: "assets/videos/These Days Visualizer.mp4",
    description: "Visualizer for a music track. Made in After effects."
  },
  {
    id: 10,
    title: "9ine 9ine",
    category: "3D",
    year: "2024",
    type: "image",
    file: "9ine 9ine.jpg",
    src: "assets/images/9ine 9ine.jpg",
    description: "3D logo design for a brand."
  },
  {
    id: 7,
    title: "VAMOS",
    category: "Digital Art",
    year: "2025",
    type: "image",
    file: "Vamos1.jpg",
    src: "assets/images/Vamos1.jpg",
    description: "Digital art inspired by claymation and stop motion animation."
  }
];

// State
let currentFilter = "All";

// DOM Elements
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");

// Modal Elements
const mediaModal = document.getElementById("mediaModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalMediaContainer = document.getElementById("modalMediaContainer");
const modalTitle = document.getElementById("modalTitle");
const modalBadge = document.getElementById("modalBadge");
const modalDescription = document.getElementById("modalDescription");

/**
 * Render project cards based on active filter
 */
function renderProjects(filter = "All") {
  const filtered = filter === "All"
    ? portfolioData
    : portfolioData.filter(item => item.category.toLowerCase() === filter.toLowerCase());

  projectsGrid.innerHTML = "";

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.setAttribute("data-id", item.id);

    const isVideo = item.type === "video";

    const mediaHtml = isVideo
      ? `<video 
            class="project-media" 
            src="${item.src}" 
            autoplay 
            muted 
            loop 
            playsinline 
            preload="metadata">
         </video>`
      : `<img 
            class="project-media" 
            src="${item.src}" 
            alt="${item.title}" 
            loading="lazy" />`;

    const badgeIcon = isVideo
      ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`
      : `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>`;

    card.innerHTML = `
      <div class="project-media-wrapper">
        ${mediaHtml}
        <div class="project-badge-type">
          ${badgeIcon}
          <span>${item.category}</span>
        </div>
        <div class="project-overlay">
          <div class="project-overlay-content">
            <h3 class="project-overlay-title">${item.title}</h3>
            <p class="project-overlay-desc">${item.description}</p>
          </div>
        </div>
      </div>
      <div class="project-info">
        <h3 class="project-title">${item.title}</h3>
        <p class="project-meta">${item.category}</p>
      </div>
    `;

    // Click card to open modal
    card.addEventListener("click", () => openModal(item));

    projectsGrid.appendChild(card);
  });
}

/**
 * Filter button click handler
 */
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderProjects(currentFilter);
  });
});

/**
 * Modal Lightbox Functions
 */
function openModal(item) {
  modalTitle.textContent = item.title;
  modalBadge.textContent = item.category;
  modalDescription.textContent = item.description;

  modalMediaContainer.innerHTML = "";

  if (item.type === "video") {
    const video = document.createElement("video");
    video.src = item.src;
    video.controls = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    video.style.width = "100%";
    video.style.maxHeight = "70vh";
    modalMediaContainer.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.title;
    img.style.width = "100%";
    img.style.maxHeight = "70vh";
    modalMediaContainer.appendChild(img);
  }

  mediaModal.classList.add("active");
  mediaModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  mediaModal.classList.remove("active");
  mediaModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  // Pause any video inside modal to avoid background audio
  const video = modalMediaContainer.querySelector("video");
  if (video) {
    video.pause();
    video.src = "";
  }
  modalMediaContainer.innerHTML = "";
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

// Escape key to close modal
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mediaModal.classList.contains("active")) {
    closeModal();
  }
});

/**
 * Navbar scroll blur effect & active link tracking
 */
window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Active section tracking
  const sections = document.querySelectorAll("section[id]");
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }
  });
});

/**
 * Mobile Hamburger Menu Toggle
 */
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    mobileMenu.classList.toggle("open");
  });

  // Close mobile menu when a nav link is clicked
  mobileMenu.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("open");
      mobileMenu.classList.remove("open");
    });
  });
}

/**
 * Contact Form Submission with Toast
 */
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name");

    showToast(`Thank you, ${name}! Your message has been sent successfully.`);
    contactForm.reset();
  });
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

// Initial Render
document.addEventListener("DOMContentLoaded", () => {
  renderProjects("All");
});
