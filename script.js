/**
 * DLM! LABS - Studio JavaScript & Dataset
 * Multidisciplinary Creative Studio: Music × Technology × Art
 */

// ==========================================
// 1. ART PORTFOLIO DATASET (PRESERVED)
// ==========================================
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
    title: "Music Visualizer",
    category: "Motion Graphics",
    year: "2026",
    type: "video",
    file: "Lockup! Web optimized.mp4",
    src: "assets/videos/Lockup! Web optimized.mp4",
    description: "A fun PinkPantheress inspired visualizer. Made in After Effects."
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
    title: "DOOMSCROLLERS Art",
    category: "Graphic Design",
    year: "2026",
    type: "image",
    file: "Game interface.png",
    src: "assets/images/Game interface.png",
    description: "Designed the interface and visual gameplay system for the DOOMSCROLLERS rhythm game."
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
    title: "Now Playing Motion",
    category: "Motion Graphics",
    year: "2026",
    type: "video",
    file: "Dlm2 Doomscrollers.mp4",
    src: "assets/videos/Dlm2 Doomscrollers.mp4",
    description: "Designed motion graphics for the DOOMSCROLLERS campaign. Made in After Effects."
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
    title: "FJJ Brand",
    category: "3D",
    year: "2023",
    type: "image",
    file: "Y2k 4.jpg",
    src: "assets/images/Y2k 4.jpg",
    description: "Logo design and 3D visual language for a clothing brand."
  },
  {
    id: 17,
    title: "Audio Jungle",
    category: "3D",
    year: "2025",
    type: "image",
    file: "CDJ scene.png",
    src: "assets/images/CDJ scene.png",
    description: "Modeled music equipment and CDJ environment design."
  },
  {
    id: 4,
    title: "Tv Wall",
    category: "3D",
    year: "2025",
    type: "video",
    file: "LoadingLowQual.mp4",
    src: "assets/videos/LoadingLowQual.mp4",
    description: "TV wall installation design with dynamic screen animations."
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
    description: "Ghost Bunny, an original character design and 3D rig."
  },
  {
    id: 8,
    title: "TRACE Live with Fireboy",
    category: "Motion Graphics",
    year: "2023",
    type: "video",
    file: "Fireboy 34.mp4",
    src: "assets/videos/Fireboy 34.mp4",
    description: "Motion graphics visuals for live concert performance."
  },
  {
    id: 11,
    title: "Event Teaser (LIVE MIX)",
    category: "3D",
    year: "2025",
    type: "video",
    file: "Event Signboard Teaser.mp4",
    src: "assets/videos/Event Signboard Teaser.mp4",
    description: "A teaser video for LIVE MIX, a daytime event. Blends a 3D signboard with 2D typography."
  },
  {
    id: 12,
    title: "Bet9ja Top 10",
    category: "Graphic Design",
    year: "2023",
    type: "image",
    file: "Bet9ja Top 10.jpg",
    src: "assets/images/Bet9ja Top 10.jpg",
    description: "Graphic system for top 10 television broadcasting."
  },
  {
    id: 13,
    title: "Glenfiddich Campaign",
    category: "Motion Graphics",
    year: "2024",
    type: "video",
    file: "Glenfiddich.mp4",
    src: "assets/videos/Glenfiddich.mp4",
    description: "A motion graphics piece for a Glenfiddich promotional campaign."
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
    description: "Motion graphics stage visuals for live performance with Johnny Drille."
  },
  {
    id: 16,
    title: "Trace Live with Ruger",
    category: "Digital Art",
    year: "2025",
    type: "image",
    file: "Trace Live Ruger.jpg",
    src: "assets/images/Trace Live Ruger.jpg",
    description: "Stage visual direction for live performance with RUGER."
  },
  {
    id: 19,
    title: "These Days Visualizer",
    category: "Motion Graphics",
    year: "2025",
    type: "video",
    file: "These Days Visualizer.mp4",
    src: "assets/videos/These Days Visualizer.mp4",
    description: "Visualizer for music track. Made in After Effects."
  },
  {
    id: 10,
    title: "9ine 9ine",
    category: "3D",
    year: "2024",
    type: "image",
    file: "9ine 9ine.jpg",
    src: "assets/images/9ine 9ine.jpg",
    description: "3D brand identity and logo design."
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

// ==========================================
// 2. MUSIC DATASET (RADIO, DJ, EVENTS, PROJECTS)
// ==========================================
const musicData = {
  radio: [
    {
      id: "radio-01",
      title: "DLM! RADIO 004 // Sunset Club Sessions",
      date: "February 2026",
      duration: "58:40",
      genre: "Afro House / Baile / Electronic",
      description: "A rhythmic exploration moving from downtempo grooves into high-energy club edits, unreleased edits, and percussive blends.",
      image: "assets/images/CDJ scene.png",
      video: "assets/videos/DJ scene13mb.mp4",
      tracklist: [
        "01. DLM! - Intro & Modular Percussion",
        "02. Uncle Waffles x DLM! (Club Edit)",
        "03. CAPITAN! - Unreleased Dub",
        "04. Keinemusik - Move (DLM! Baile Rework)",
        "05. DLM! - Late Night Rhythm Loop"
      ]
    },
    {
      id: "radio-02",
      title: "DLM! RADIO 003 // Future Groove Exploration",
      date: "January 2026",
      duration: "62:15",
      genre: "Amapiano / UK Garage / Global Bass",
      description: "Crossing frequencies between African log drums, London garage swing, and modular basslines.",
      image: "assets/images/9ine 9ine.jpg",
      video: "assets/videos/Lockup! Web optimized.mp4",
      tracklist: [
        "01. DLM! - Orbital Resonance",
        "02. PinkPantheress - Nice to meet you (DLM! 2-Step Edit)",
        "03. Sarz - High Energy Blend",
        "04. CAPITAN! - Polyphonic Pulse",
        "05. DLM! - Outro Drift"
      ]
    }
  ],
  mixes: [
    {
      id: "mix-01",
      title: "LIVE MIX: Rooftop Sunset Session",
      category: "DJ Set",
      date: "2026",
      duration: "45 mins",
      bpm: "124 - 130 BPM",
      image: "assets/images/CDJ scene.png",
      video: "assets/videos/DJ scene13mb.mp4",
      description: "Live recording from the high-energy rooftop session blending deep house rhythms, Afrobeat edits, and custom bootlegs."
    },
    {
      id: "mix-02",
      title: "Warehouse Midnight Pulse",
      category: "Club Mix",
      date: "2025",
      duration: "52 mins",
      bpm: "128 - 135 BPM",
      image: "assets/images/Vamos1.jpg",
      video: "assets/videos/DanceFloor.mp4",
      description: "A relentless late-night underground journey packed with rolling percussion, UK funky beats, and heavy sub frequencies."
    },
    {
      id: "mix-03",
      title: "Vibration 002: Modular Textures",
      category: "Studio Mix",
      date: "2025",
      duration: "40 mins",
      bpm: "118 - 126 BPM",
      image: "assets/images/Y2k 4.jpg",
      video: "assets/videos/These Days Visualizer.mp4",
      description: "An experimental studio session exploring sound design, ambient intros, and percussive dance rhythms."
    }
  ],
  events: [
    {
      id: "event-live-mix",
      title: "LIVE MIX",
      tagline: "Recurring Music & Social Energy",
      role: "Founder, Resident DJ & Creative Director",
      venue: "Rotating Venues & Rooftops",
      date: "2024 - Present",
      attendance: "500+ Guests per Edition",
      video: "assets/videos/Event Signboard Teaser.mp4",
      video2: "assets/videos/DanceFloor.mp4",
      description: "LIVE MIX is a recurring music and social event series combining progressive DJ curation, energetic day-to-night transitions, custom stage visuals, and vibrant subcultural community.",
      highlights: [
        "Bespoke 3D visual identity and motion graphics stage design",
        "Curated multi-genre DJ line-ups and live blends",
        "Interactive experiential pop-ups and branded aesthetics"
      ]
    },
    {
      id: "event-trace-live",
      title: "TRACE Live Concert Series",
      tagline: "Live Stage Visuals & Experience",
      role: "Visual Designer & Motion Lead",
      venue: "Terra Kulture / Live Arenas",
      date: "2023 - 2025",
      attendance: "1,200+ Live Attendees",
      video: "assets/videos/Fireboy 34.mp4",
      description: "Developed motion graphics and visual atmosphere for premier live concert performances featuring Fireboy DML, Johnny Drille, and Ruger."
    }
  ],
  projects: [
    {
      id: "proj-capitan",
      title: "CAPITAN!",
      category: "Original Production & Virtual Artist",
      year: "2025 - Present",
      type: "video",
      video: "assets/videos/Lockup! Web optimized.mp4",
      image: "assets/images/CDJ scene.png",
      description: "An original music production and virtual artist concept fusing electronic club music, experimental vocal chops, and cyberpunk visual aesthetics."
    },
    {
      id: "proj-sound-design",
      title: "Audio Experiments & Sound Design",
      category: "Synthesizer & Foley Research",
      year: "2026",
      type: "video",
      video: "assets/videos/These Days Visualizer.mp4",
      image: "assets/images/Game interface.png",
      description: "Custom synthesizer patches, rhythm game SFX libraries, and generative audio loops created specifically for interactive installations and software."
    }
  ]
};

// ==========================================
// 3. TECH & SOFTWARE DATASET
// ==========================================
const techData = {
  flagship: {
    title: "DOOMSCROLLERS",
    tagline: "Rhythm game built around music, timing, and relentless kinetic interaction.",
    status: "In Active Development",
    year: "2026",
    video: "assets/videos/Dlm2 Doomscrollers.mp4",
    image: "assets/images/Game interface.png",
    techStack: ["Unreal Engine / WebGL", "Custom Audio Engine", "DSP Rhythm Sync", "Figma / Blender 3D"],
    description: "DOOMSCROLLERS turns the addictive kinetic motion of endless scrolling into a fast-paced rhythm game. Players hit beats, navigate glitching algorithmic feeds, and sync with original electronic tracks produced in-house.",
    features: [
      "Precision beat-matching and DSP tempo-tracking engine",
      "Dynamic visual feed that reacts to player combo streaks",
      "Original electronic and Afro-electronic soundtrack produced at DLM! LABS",
      "Stylized cyberpunk / brutalist UI and custom 3D particle shaders"
    ]
  },
  software: [
    {
      id: "soft-sampler",
      title: "SAMPLER!",
      category: "Mobile Music Instrument",
      platform: "iOS / Android / Web",
      year: "2025",
      tagline: "Tactile mobile sampler for rapid beat sketching.",
      description: "A fast, expressive sampler instrument designed for thumb-driven music creation on the fly. Features 16 velocity-sensitive pads, transient slicing, pitch shifting, and instant audio export.",
      tags: ["Audio DSP", "Mobile UI", "Real-Time Synth"],
      video: "assets/videos/Phone Spread 1080 by 1350.mp4"
    },
    {
      id: "soft-cookie",
      title: "COOKIE",
      category: "Chord & Harmony Explorer",
      platform: "Web & iPadOS",
      year: "2025",
      tagline: "Intuitive chord generation tool for producers.",
      description: "An interactive harmonic tool that maps complex musical progressions into intuitive geometric grids. Generate unexpected chord substitutions, MIDI clips, and voicings without music theory hurdles.",
      tags: ["Music Theory", "MIDI Engine", "Web Audio API"],
      video: "assets/videos/Lockup! Web optimized.mp4"
    },
    {
      id: "soft-dbdj",
      title: "dbDJ",
      category: "Interactive Synthesizer & DJ Deck",
      platform: "Browser & Touch Screens",
      year: "2026",
      tagline: "Hybrid performance instrument and live DJ synth.",
      description: "A dual-deck browser synthesizer that blends stem-mixing with real-time wavetable synthesis and filter envelopes, built for live performance experimentation.",
      tags: ["Wavetable", "Web Audio", "Interactive DSP"],
      video: "assets/videos/DJ scene13mb.mp4"
    },
    {
      id: "soft-filterer",
      title: "Filterer",
      category: "AI Audio Utility",
      platform: "Desktop / CLI / API",
      year: "2024",
      tagline: "Intelligent audio profanity & stem filtering tool.",
      description: "An AI-powered audio processing utility that automatically isolates vocal tracks, recognizes explicit lyrics with microsecond timestamping, and renders broadcast-clean radio edits without phase artifacts.",
      tags: ["AI Audio", "NLP Speech Sync", "Python / C++"],
      video: "assets/videos/LoadingLowQual.mp4"
    },
    {
      id: "soft-offcut",
      title: "Offcut",
      category: "Virtual Sample Instrument",
      platform: "VST3 / AU Plugin",
      year: "2025",
      tagline: "Granular instrument built from found acoustic textures.",
      description: "A virtual instrument plugin that transforms micro-samples of recorded organic percussion and environmental noise into lush, playable polyphonic pads and rhythm beds.",
      tags: ["Granular Synthesis", "Plugin DSP", "C++ / JUCE"],
      video: "assets/videos/These Days Visualizer.mp4"
    }
  ],
  experiments: [
    {
      title: "Audio-Reactive GL Shaders",
      field: "Generative Systems",
      desc: "Real-time WebGL shaders computing Fast Fourier Transform (FFT) frequencies into fluid 3D geometries."
    },
    {
      title: "Spatial Audio Field Recordings",
      field: "Audio Research",
      desc: "Binaural sound capture and convolution reverb modeling of urban club spaces."
    },
    {
      title: "Algorithmic Rhythm Sequencer",
      field: "Music Technology",
      desc: "Euclidean rhythm generator programmed to explore polyrhythmic syncopations in West African drumming."
    }
  ]
};

// ==========================================
// 4. SHARED UI CONTROLLERS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initModal();
  initAudioSimulators();
  initScrollReveal();
  initFilterBars();
  initSlideshows();
  initHeaderContrastDetector();
});

/**
 * Hero Slideshow Component
 * Multi-image slideshow controller with auto-play, pause-on-hover, and smooth transitions
 */
function initSlideshows() {
  const slideshows = document.querySelectorAll(".hero-slideshow-wrapper");

  slideshows.forEach(wrapper => {
    const slides = wrapper.querySelectorAll(".slideshow-slide");
    if (slides.length <= 1) return;

    const prevBtn = wrapper.querySelector(".prev-btn");
    const nextBtn = wrapper.querySelector(".next-btn");
    const dotsContainer = wrapper.querySelector(".slideshow-dots");
    const autoplayInterval = parseInt(wrapper.getAttribute("data-autoplay"), 10) || 4500;

    let currentIndex = 0;
    let timer = null;

    // Generate pagination dots if container exists
    if (dotsContainer) {
      dotsContainer.innerHTML = "";
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.className = `slideshow-dot ${i === 0 ? "active" : ""}`;
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.addEventListener("click", () => {
          goToSlide(i);
          resetTimer();
        });
        dotsContainer.appendChild(dot);
      });
    }

    const dots = dotsContainer ? dotsContainer.querySelectorAll(".slideshow-dot") : [];

    function goToSlide(index) {
      slides[currentIndex].classList.remove("active");
      if (dots[currentIndex]) dots[currentIndex].classList.remove("active");

      currentIndex = (index + slides.length) % slides.length;

      slides[currentIndex].classList.add("active");
      if (dots[currentIndex]) dots[currentIndex].classList.add("active");
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    function startTimer() {
      if (!timer) {
        timer = setInterval(nextSlide, autoplayInterval);
      }
    }

    function stopTimer() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function resetTimer() {
      stopTimer();
      startTimer();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        prevSlide();
        resetTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        nextSlide();
        resetTimer();
      });
    }

    wrapper.addEventListener("mouseenter", stopTimer);
    wrapper.addEventListener("mouseleave", startTimer);

    // Touch swipe support
    let touchStartX = 0;
    wrapper.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopTimer();
    }, { passive: true });

    wrapper.addEventListener("touchend", (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 40) {
        if (diff < 0) nextSlide();
        else prevSlide();
      }
      startTimer();
    }, { passive: true });

    startTimer();
  });
}

/**
 * Navbar & Mobile Drawer
 */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 30) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggle.classList.remove("open");
      });
    });
  }
}

/**
 * Dynamic Localized Header Contrast Inversion System
 * Checks the exact background underneath each individual header element:
 * - DLM! LABS Logo (.nav-logo)
 * - Navigation links (.nav-link)
 * - Menu toggle button (#menuToggle)
 * 
 * Adapts colors independently without global coupling, preventing flicker
 * using hysteresis and requestAnimationFrame optimization.
 */
function initHeaderContrastDetector() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const navLinks = navbar.querySelectorAll(".nav-link");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  // Track each adaptive item independently (nav links and menu toggle)
  const adaptiveItems = [];
  navLinks.forEach(link => {
    adaptiveItems.push({ el: link, type: "link", isDark: false });
  });
  if (menuToggle) adaptiveItems.push({ el: menuToggle, type: "toggle", isDark: false });

  /**
   * Evaluates the perceived luminance of a single DOM element.
   * Returns a number between 0 (black) and 255 (white), or null if transparent.
   */
  function getElementLuminance(el) {
    if (!el || el === document.body || el === document.documentElement) {
      return 255; // Body default is white (#ffffff)
    }

    // Explicit dark section & component class checks
    if (
      el.matches(
        ".manifesto-section, .footer, .livemix-spotlight, .doomscrollers-hero, .modal, .modal-dialog, .radio-media, .video-container, .hero-media, .card-dark, [data-theme='dark'], [data-bg='dark']"
      ) ||
      el.closest(".manifesto-section, .footer, .livemix-spotlight, .doomscrollers-hero, .modal, .footer")
    ) {
      return 20; // Definite dark background
    }

    // Video, Canvas or Dark Media element check
    if (el.tagName === "VIDEO" || el.tagName === "CANVAS" || el.closest("video, canvas, .radio-media")) {
      return 25;
    }

    // Computed style check
    const style = window.getComputedStyle(el);
    const bg = style.backgroundColor;
    if (bg && bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") {
      const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (match) {
        const r = parseInt(match[1], 10);
        const g = parseInt(match[2], 10);
        const b = parseInt(match[3], 10);
        const a = match[4] !== undefined ? parseFloat(match[4]) : 1;

        if (a >= 0.35) {
          // Standard ITU-R BT.709 relative perceived luminance
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        }
      }
    }

    // Gradient background check
    const bgImg = style.backgroundImage;
    if (bgImg && bgImg !== "none") {
      if (bgImg.includes("linear-gradient") || bgImg.includes("radial-gradient")) {
        if (
          bgImg.includes("10, 13, 20") ||
          bgImg.includes("0, 0, 0") ||
          bgImg.includes("#0a0d14") ||
          bgImg.includes("#121824")
        ) {
          return 25;
        }
      }
    }

    return null; // Transparent / proceed down the DOM stack
  }

  /**
   * Sample the screen coordinate (x, y) through transparent layers
   * to find the true underlying content luminance.
   */
  function sampleLuminanceAt(x, y) {
    if (x < 0 || x > window.innerWidth || y < 0 || y > window.innerHeight) {
      return 255;
    }

    const elements = document.elementsFromPoint(x, y);
    if (!elements || elements.length === 0) return 255;

    for (let i = 0; i < elements.length; i++) {
      const target = elements[i];
      // Skip the navbar and any elements inside it
      if (navbar.contains(target) || target === navbar) {
        continue;
      }

      const lum = getElementLuminance(target);
      if (lum !== null) {
        return lum;
      }
    }

    return 255; // Default white background
  }

  /**
   * Evaluates and updates the contrast state of a single header element.
   */
  function checkElementContrast(item) {
    const rect = item.el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0 || rect.bottom < 0 || rect.top > window.innerHeight) {
      return;
    }

    const centerY = rect.top + rect.height / 2;
    let isDark;

    if (item.type === "logo") {
      // Sample 3 points across the logo width for stability
      const lumLeft = sampleLuminanceAt(rect.left + rect.width * 0.2, centerY);
      const lumMid = sampleLuminanceAt(rect.left + rect.width * 0.5, centerY);
      const lumRight = sampleLuminanceAt(rect.left + rect.width * 0.8, centerY);

      const avgLum = (lumLeft + lumMid + lumRight) / 3;
      // Hysteresis threshold to prevent rapid fluttering
      const threshold = item.isDark ? 145 : 125;
      isDark = avgLum < threshold;
    } else {
      // Single element (nav link, menu button)
      const centerX = rect.left + rect.width / 2;
      const lum = sampleLuminanceAt(centerX, centerY);
      const threshold = item.isDark ? 145 : 125;
      isDark = lum < threshold;
    }

    if (item.isDark !== isDark) {
      item.isDark = isDark;
      item.el.classList.toggle("is-on-dark", isDark);
    }
  }

  let isTicking = false;
  function updateAll() {
    for (let i = 0; i < adaptiveItems.length; i++) {
      checkElementContrast(adaptiveItems[i]);
    }

    // Also update global navbar class if any item is dark for general theme cohesion
    const anyDark = adaptiveItems.some(item => item.isDark);
    navbar.classList.toggle("nav-inverted", anyDark);

    isTicking = false;
  }

  function requestTick() {
    if (!isTicking) {
      requestAnimationFrame(updateAll);
      isTicking = true;
    }
  }

  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick, { passive: true });

  // Initial check on load and layout settlement
  requestTick();
  window.addEventListener("load", requestTick);
}

/**
 * Reusable Lightbox / Media Modal
 */
let mediaModal, modalBackdrop, modalClose, modalMediaContainer, modalTitle, modalBadge, modalDescription;

function initModal() {
  mediaModal = document.getElementById("mediaModal");
  modalBackdrop = document.getElementById("modalBackdrop");
  modalClose = document.getElementById("modalClose");
  modalMediaContainer = document.getElementById("modalMediaContainer");
  modalTitle = document.getElementById("modalTitle");
  modalBadge = document.getElementById("modalBadge");
  modalDescription = document.getElementById("modalDescription");

  if (!mediaModal) return;

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeModal);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mediaModal.classList.contains("active")) {
      closeModal();
    }
  });
}

function openModal(data) {
  if (!mediaModal) return;

  modalTitle.textContent = data.title || "DLM! LABS";
  modalBadge.textContent = data.category || data.genre || "Creative Project";
  modalDescription.textContent = data.description || "";

  modalMediaContainer.innerHTML = "";

  const isVideo = data.type === "video" || (data.src && data.src.endsWith(".mp4")) || data.video;
  const mediaSrc = data.src || data.video || data.image;

  if (isVideo) {
    const video = document.createElement("video");
    video.src = mediaSrc;
    video.controls = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;
    video.style.width = "100%";
    video.style.maxHeight = "70vh";
    modalMediaContainer.appendChild(video);
  } else if (mediaSrc) {
    const img = document.createElement("img");
    img.src = mediaSrc;
    img.alt = data.title || "Media";
    img.style.width = "100%";
    img.style.maxHeight = "70vh";
    img.style.objectFit = "contain";
    modalMediaContainer.appendChild(img);
  }

  mediaModal.classList.add("active");
  mediaModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  if (!mediaModal) return;
  mediaModal.classList.remove("active");
  mediaModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  // Stop video playback on close
  const video = modalMediaContainer.querySelector("video");
  if (video) {
    video.pause();
    video.src = "";
  }
  modalMediaContainer.innerHTML = "";
}

/**
 * Filter Bar for Art Portfolio Page
 */
function initFilterBars() {
  const projectsGrid = document.getElementById("projectsGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (!projectsGrid) return;

  function renderArt(filter = "All") {
    const filtered = filter === "All"
      ? portfolioData
      : portfolioData.filter(item => item.category.toLowerCase() === filter.toLowerCase());

    projectsGrid.innerHTML = "";

    filtered.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "project-card reveal-on-scroll";
      card.setAttribute("data-id", item.id);
      card.style.transitionDelay = `${(index % 6) * 0.09}s`;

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

      card.addEventListener("click", () => openModal(item));
      projectsGrid.appendChild(card);
      if (scrollObserver) {
        scrollObserver.observe(card);
      }
    });
  }

  // Initial render
  renderArt("All");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      renderArt(filter);
    });
  });
}

/**
 * Audio Player Simulator & Waveforms for Music Page
 */
function initAudioSimulators() {
  const audioButtons = document.querySelectorAll("[data-audio-trigger]");
  audioButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const itemId = btn.getAttribute("data-audio-trigger");
      let item = musicData.radio.find(r => r.id === itemId) || 
                 musicData.mixes.find(m => m.id === itemId) || 
                 musicData.projects.find(p => p.id === itemId);

      if (item) {
        openModal({
          title: item.title,
          category: item.genre || item.category || "Audio Dispatch",
          description: item.description,
          video: item.video,
          image: item.image,
          type: "video"
        });
      }
    });
  });
}

/**
 * Contact Form Simulation with Toast Feedback
 */
const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name") ? document.getElementById("name").value : "Creative Collaborator";
    showToast(`Transmission received, ${name}. DLM! LABS will connect shortly.`);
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

/**
 * Scroll Reveal & Dynamic Blur-Fade System
 */
let scrollObserver;

function initScrollReveal() {
  // Trigger initial hero blur/fade stagger on page load
  initHeroLoadAnimations();

  // Elements to automatically observe for scroll blur-fade reveal
  const targets = document.querySelectorAll(
    ".section-header, .section-title, .section-subtitle, " +
    ".discipline-card, .flagship-banner, .mini-dispatch-card, " +
    ".radio-card, .mix-card, .show-card, .livemix-spotlight, " +
    ".software-card, .doomscrollers-hero, .experiment-box, " +
    ".project-card, .triad-card, .contact-card, .contact-info-wrapper, " +
    ".about-content, .manifesto-content, .work-availability-box"
  );

  targets.forEach((el) => {
    el.classList.add("reveal-on-scroll");
  });

  scrollObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: "0px 0px -40px 0px",
    threshold: 0.08
  });

  targets.forEach(el => scrollObserver.observe(el));
}

/**
 * Initial Hero Load Blur-Fade Stagger Animation
 */
function initHeroLoadAnimations() {
  const heroElements = [
    { sel: ".hero-badge", delay: "delay-1" },
    { sel: ".hero-title", delay: "delay-2" },
    { sel: ".hero-tagline", delay: "delay-3" },
    { sel: ".hero-subtitle", delay: "delay-4" },
    { sel: ".hero-actions", delay: "delay-5" },
    { sel: ".studio-portal-preview", delay: "delay-3" },
    { sel: ".music-hero .badge-pill", delay: "delay-1" },
    { sel: ".music-hero .hero-title", delay: "delay-2" },
    { sel: ".music-hero .hero-subtitle", delay: "delay-3" },
    { sel: ".music-hero .hero-social-links", delay: "delay-4" },
    { sel: ".tech-hero .badge-pill", delay: "delay-1" },
    { sel: ".tech-hero .hero-title", delay: "delay-2" },
    { sel: ".tech-hero .hero-subtitle", delay: "delay-3" },
    { sel: ".art-hero-media-wrapper", delay: "delay-1" },
    { sel: ".art-hero .badge-pill", delay: "delay-2" },
    { sel: ".art-hero-title", delay: "delay-2" },
    { sel: ".art-hero .hero-subtitle", delay: "delay-3" },
    { sel: ".about-hero .badge-pill", delay: "delay-1" },
    { sel: ".about-hero .hero-title", delay: "delay-2" },
    { sel: ".contact-hero .badge-pill", delay: "delay-1" },
    { sel: ".contact-hero .hero-title", delay: "delay-2" },
    { sel: ".contact-hero .hero-subtitle", delay: "delay-3" }
  ];

  heroElements.forEach(item => {
    const el = document.querySelector(item.sel);
    if (el) {
      el.classList.add("animate-load", item.delay);
    }
  });
}
