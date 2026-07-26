// script.js

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. MOBILE MENU TOGGLE
  const menuToggle = document.getElementById('mobile-menu');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-item');
  const navbar = document.querySelector('.navbar');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('active')) {
          icon.classList.add('fa-xmark');
          icon.classList.remove('fa-bars');
        } else {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      }
    });
  }

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (navLinks) navLinks.classList.remove('active');
    });
  });

  // 2. NAVBAR SCROLL EFFECT
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // 3. TYPEWRITER EFFECT
  const words = ["Software Engineer", "Web Developer", "Mobile App Developer", "Game Developer", "Video Editor & Creative"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typewriterElement = document.getElementById("typewriter");

  function typeEffect() {
    if (!typewriterElement) return;

    const currentWord = words[wordIndex];
    if (isDeleting) {
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
  }

  typeEffect();

  // 4. PORTFOLIO FILTER TABS
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 5. CONTACT FORM SUBMISSION
  const contactForm = document.getElementById('portfolio-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      alert(`Thank you ${name}, S M Mosabbirul Islam has received your message!`);
      contactForm.reset();
    });
  }

  // 6. DYNAMIC PROJECT MODAL
  const projectsData = {
    1: {
      title: "Cinematic Commercial Reel",
      category: "Video & Motion",
      description: "A commercial advertisement video edited using Adobe Premiere Pro & After Effects. Features dynamic cuts, color grading (LUTs), audio synchronization, and motion graphics.",
      tools: ["Premiere Pro", "After Effects", "Color Grading", "Sound Design"]
    },
    2: {
      title: "SaaS Analytics Dashboard",
      category: "Web Development",
      description: "A full-stack React analytics web app with dark UI architecture, interactive data tables, chart visualization, and access controls.",
      tools: ["React", "JavaScript (ES6)", "CSS Grid", "Chart.js"]
    },
    3: {
      title: "Fitness & Task Tracker Mobile App",
      category: "Mobile App Development",
      description: "A cross-platform mobile application engineered with Flutter for iOS and Android. Tracks habits, daily exercise routines, and user tasks.",
      tools: ["Flutter", "Dart", "Firebase", "Provider"]
    },
    4: {
      title: "Travel Vlog Cinematic Edit",
      category: "Video Editing",
      description: "An engaging vlog edit featuring fast-paced cuts, sound design, color balancing, lower-thirds, and transition effects.",
      tools: ["Premiere Pro", "Audio Editing", "VFX"]
    },
    5: {
      title: "E-Commerce Web Application",
      category: "Web Development",
      description: "An interactive online store interface with search filtering, cart state management, checkout workflow, and mobile responsiveness.",
      tools: ["React", "HTML5", "CSS3", "JavaScript"]
    },
    6: {
      title: "Product Teaser Motion Video",
      category: "Motion Graphics",
      description: "A product teaser with kinetic typography, camera tracking, particle lighting effects, and 2D/3D visual sequences.",
      tools: ["After Effects", "3D Camera", "Motion Design"]
    }
  };

  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const closeModal = document.querySelector('.close-modal');
  const detailButtons = document.querySelectorAll('.view-details');

  detailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      const data = projectsData[projectId];

      if (data && modalBody && modal) {
        modalBody.innerHTML = `
          <span style="color: var(--accent-cyan); font-size: 0.8rem; font-weight: 600; text-transform: uppercase;">${data.category}</span>
          <h2 style="font-size: 1.8rem; margin: 0.5rem 0 1rem 0; color: #fff;">${data.title}</h2>
          <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.6;">${data.description}</p>
          <div style="margin-bottom: 1.5rem;">
            <h4 style="font-size: 0.9rem; color: #fff; margin-bottom: 0.5rem;">Technologies Used:</h4>
            <div class="tag-container">
              ${data.tools.map(tool => `<span class="tag">${tool}</span>`).join('')}
            </div>
          </div>
          <button class="btn btn-primary" onclick="document.getElementById('project-modal').style.display='none'" style="padding: 0.6rem 1.5rem; font-size: 0.85rem;">Close Project</button>
        `;
        modal.style.display = 'flex';
      }
    });
  });

  if (closeModal) {
    closeModal.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
});


