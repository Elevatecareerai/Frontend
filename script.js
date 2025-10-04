// Carousel data
const carouselItems = [
  {
    title: "AI Communication Coach",
    description: "Master professional communication with AI-powered feedback and personalized coaching sessions for interviews and presentations.",
    buttonText: "Try Now",
    gradient: "from-blue-500 to-purple-600",
    videoSrc: "video1.mp4"
  },
  {
    title: "AI Mock Interview",
    description: "Practice realistic interviews with AI agents tailored to your field, experience level, and target companies.",
    buttonText: "Try Now", 
    gradient: "from-green-500 to-teal-600",
    videoSrc: "video3.mp4"
  },
  {
    title: "AI Career Guide",
    description: "Get personalized career advice, planning, and strategic guidance for your professional journey and growth.",
    buttonText: "Try Now",
    gradient: "from-orange-500 to-red-600",
    videoSrc: "video3.mp4"
  },
  {
    title: "Coder Arena",
    description: "Sharpen your coding skills with interactive challenges, contests, algorithm practice and real-time feedback.",
    buttonText: "Try Now",
    gradient: "from-purple-500 to-pink-600",
    videoSrc: "video2.mp4"
  },
  {
    title: "Interview Prep Hub",
    description: "Comprehensive interview preparation with curated resources, mock tests, industry insights and expert tips.",
    buttonText: "Try Now",
    gradient: "from-indigo-500 to-blue-600",
    videoSrc: "video2.mp4"
  }
];

// Premium features data
const featuresData = [
    {
      title: "AI Career Coach – Discover Your Best-Fit Career",
      description: "87% of students and professionals fail to identify roles that truly fit their skills and values. Our AI-powered Career Coach analyzes your strengths, competencies, work-life values, and cultural fit.",
      statistics: "Users report 72% higher clarity in career direction and 65% increase in role satisfaction.",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
      gradient: "from-orange-500 to-red-600"
    },
    {
      title: "AI Mock Interview Agent – Real-Time Practice",
      description: "76% of candidates underperform in interviews due to lack of practice. The AI Mock Interview Agent creates realistic simulations with instant, personalized feedback.",
      statistics: "91% increase in job readiness and 3x improvement in interview success rates.",
      icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      title: "AI Communication Coach – Master Professional Skills",
      description: "68% of hiring managers cite poor communication as the #1 reason candidates fail. Our AI Communication Coach helps practice grammar, fluency, tone, and scenarios.",
      statistics: "80% improvement in professional fluency and 63% stronger presentation confidence.",
      icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "Mock Interview Hub – Practice Makes Perfect",
      description: "Step into your next interview with confidence! Our AI-driven mock interviews provide personalized feedback, helping you refine skills and perfect answers.",
      statistics: "78% better recruiter impressions and 64% faster job offers after practice sessions.",
      icon: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      gradient: "from-green-500 to-emerald-600"
    },
    {
      title: "Coder Arena – Sharpen Technical Skills",
      description: "7 out of 10 tech candidates struggle with coding rounds. Practice algorithm challenges, data structures, and mock technical tests in real-time.",
      statistics: "60% faster coding efficiency and 85% better chances at top tech firms.",
      icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
      gradient: "from-indigo-500 to-purple-600"
    },
    {
      title: "AI Resume Builder – ATS-Optimized Perfection",
      description: "85% of resumes get rejected by ATS systems. Our AI Resume Builder creates perfectly formatted, keyword-optimized resumes that pass filters.",
      statistics: "89% increase in interview callbacks and 73% faster application responses.",
      icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
      gradient: "from-teal-500 to-cyan-600"
    }
  ];

// Achievements data
const achievementsData = [
  {
    number: "50K+",
    label: "Students Placed",
    description: "Successfully placed in top companies",
    color: "from-green-400 to-emerald-600"
  },
  {
    number: "91%",
    label: "Success Rate",
    description: "Average career improvement rate",
    color: "from-blue-400 to-indigo-600"
  },
  {
    number: "500+",
    label: "Partner Companies",
    description: "Leading organizations worldwide",
    color: "from-purple-400 to-pink-600"
  },
  {
    number: "24/7",
    label: "AI Support",
    description: "Round-the-clock assistance",
    color: "from-orange-400 to-red-600"
  },
  {
    number: "10K+",
    label: "Active Users",
    description: "Monthly active users",
    color: "from-cyan-400 to-blue-600"
  }
];

let currentSlide = 0;
let currentFeature = 0;
const totalSlides = carouselItems.length;
const totalFeatures = featuresData.length;

function showResumeSection() {
  const resumeSection = document.getElementById('upload-section');
  if (resumeSection) {
    resumeSection.style.display = 'block';
  }
}

function hideResumeSection() {
  const resumeSection = document.getElementById('upload-section');
  if (resumeSection) {
    resumeSection.style.display = 'none';
  }
}


document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initCarousel();
  initFeaturesSlider();
  initAchievements();
  setupScrollAnimations();
  setupFileUpload();
  setupNavigation();
  initTestimonialsCarousel();
  hideResumeSection();

  const getStartedBtn = document.querySelector('.cta-button');
  if (getStartedBtn) {
    getStartedBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showResumeSection();
 
      const resumeSection = document.getElementById('upload-section');
      if (resumeSection) {
        resumeSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }


  document.addEventListener('mousemove', handleMouseMove);


  setupInteractiveElements();


  setupVideoFallback();


  setupSmoothScrolling();


  handleMissingElements();
});


function initCarousel() {
  const carousel = document.getElementById('carousel');
  const indicators = document.getElementById('indicators');
  
  if (!carousel || !indicators) return;
  

  carousel.innerHTML = '';
  indicators.innerHTML = '';
  
  carouselItems.forEach((item, index) => {
 
    const carouselItem = document.createElement('div');
    carouselItem.className = 'carousel-item';
    carouselItem.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <button class="try-now-btn">${item.buttonText}</button>
    `;
    carousel.appendChild(carouselItem);


    const button = carouselItem.querySelector('.try-now-btn');
    button.addEventListener('click', () => {
      const videoModal = document.getElementById('video-modal');
      const modalVideo = document.getElementById('modal-video');
      if (videoModal && modalVideo) {
        modalVideo.src = item.videoSrc;
        videoModal.classList.remove('hidden');
        modalVideo.play();
      }
    });
    

    const indicator = document.createElement('div');
    indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
    indicator.addEventListener('click', () => goToSlide(index));
    indicators.appendChild(indicator);
  });
  
  updateCarousel();
  

  setInterval(nextSlide, 4000);
}

function updateCarousel() {
  const items = document.querySelectorAll('.carousel-item');
  const indicators = document.querySelectorAll('.indicator');

  items.forEach((item, index) => {
    const angle = (index - currentSlide) * (360 / totalSlides);
    const distance = 300;
    const normalizedAngle = ((angle % 360) + 360) % 360;
    const isBehind = normalizedAngle > 90 && normalizedAngle < 270;
    const isSide = !isBehind && index !== currentSlide;

    item.style.transform = `
      rotateY(${angle}deg)
      translateZ(${distance}px)
      ${isBehind ? 'translateZ(-1000px)' : ''}
    `;
    item.style.opacity = index === currentSlide ? '1' : (isBehind ? '0' : '0');
    item.style.visibility = isBehind ? 'hidden' : 'visible';
    item.style.display = isBehind ? 'none' : 'block';
  });

  indicators.forEach((indicator, index) => {
    indicator.classList.toggle('active', index === currentSlide);
  });
}

function goToSlide(index) {
  currentSlide = index;
  updateCarousel();
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateCarousel();
}


function initFeaturesSlider() {
  const container = document.getElementById('cards-container');
  const dotsContainer = document.getElementById('nav-dots');

  if (!container || !dotsContainer) return;


  container.innerHTML = '';
  dotsContainer.innerHTML = '';

  const cardsPerPage = 3;
  const totalPages = Math.ceil(featuresData.length / cardsPerPage);
  let currentPage = 0;


  const wrapper = document.createElement('div');
  wrapper.className = 'overflow-hidden w-full';
  container.appendChild(wrapper);


  const slider = document.createElement('div');
  slider.className = 'features-slider flex transition-transform duration-700 ease-in-out';
  slider.style.width = `${totalPages * 100}%`;
  wrapper.appendChild(slider);


  featuresData.forEach((feature) => {
    const card = document.createElement('div');
    card.className = 'premium-card flex-shrink-0 p-8 h-96 flex flex-col justify-between';
    card.style.width = `calc(${100 / totalPages / cardsPerPage}% - 16px)`;
    card.style.margin = '0 8px';
    card.style.transformStyle = 'preserve-3d';

    card.innerHTML = `
      <div>
        <div class="flex items-center space-x-4 mb-6">
          <div class="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${feature.icon}"></path>
            </svg>
          </div>
          <div>
            <h3 class="text-2xl font-bold text-white mb-2">${feature.title}</h3>
            <p class="text-orange-400 font-semibold text-sm">${feature.stats}</p>
          </div>
        </div>
        <p class="text-gray-300 text-lg leading-relaxed">${feature.description}</p>
      </div>
      <button class="try-now-btn self-start">Learn More</button>
    `;



    slider.appendChild(card);
  });

 
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement('div');
    dot.className = `w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${i === 0 ? 'bg-orange-500 w-8' : 'bg-gray-600'}`;
    dot.addEventListener('click', () => goToFeature(i));
    dotsContainer.appendChild(dot);
  }

  function goToFeature(pageIndex) {
    currentPage = pageIndex;
    const offset = -(pageIndex * (100 / totalPages));
    slider.style.transform = `translateX(${offset}%)`;

    const dots = dotsContainer.querySelectorAll('div');
    dots.forEach((dot, i) => {
      if (i === pageIndex) {
        dot.classList.remove('bg-gray-600', 'w-3');
        dot.classList.add('bg-orange-500', 'w-8');
      } else {
        dot.classList.remove('bg-orange-500', 'w-8');
        dot.classList.add('bg-gray-600', 'w-3');
      }
    });
  }

  function nextFeature() {
    currentPage = (currentPage + 1) % totalPages;
    goToFeature(currentPage);
  }


  setInterval(nextFeature, 5000);


  goToFeature(0);
}


function initAchievements() {
  const container = document.getElementById('achievements-chain');
  if (!container) return;
  
  let currentIndex = 0;
  const cards = [];
  
 
  achievementsData.forEach((achievement, index) => {
    const card = document.createElement('div');
    card.className = 'premium-card absolute transition-all duration-1000 ease-in-out';
    card.style.transformStyle = 'preserve-3d';
    
    card.innerHTML = `
      <div class="p-6 w-64 h-40 flex flex-col justify-center items-center text-center">
        <div class="w-12 h-12 bg-gradient-to-br ${achievement.color} rounded-xl flex items-center justify-center mb-3 shadow-lg">
          <span class="text-white font-bold text-lg">${index + 1}</span>
        </div>
        <h3 class="text-3xl font-black text-white mb-1">${achievement.number}</h3>
        <p class="text-orange-400 font-semibold text-sm mb-1">${achievement.label}</p>
        <p class="text-gray-400 text-xs">${achievement.description}</p>
      </div>
    `;
    
    container.appendChild(card);
    cards.push(card);
  });
  
  function updateChainPositions() {
    const totalCards = achievementsData.length;

    cards.forEach((card, index) => {
   
      const relativePos = (index - currentIndex + totalCards) % totalCards;

   
      let x = 0, z = 0, rotateY = 0, opacity = 1, scale = 1, blur = 'blur(4px)';

      switch(relativePos) {
        case 0: // Center solid
          x = 0;
          z = 100;
          rotateY = 0;
          opacity = 1;
          scale = 1.1;
          blur = 'none';
          break;
        case 1: // Right 1
          x = 120;
          z = 50;
          rotateY = -10;
          opacity = 0.9;
          scale = 0.95;
          blur = 'blur(0.5px)';
          break;
        case 2: // Right 2
          x = 240;
          z = 0;
          rotateY = -20;
          opacity = 0.7;
          scale = 0.9;
          blur = 'blur(2px)';
          break;
        case 3: // Left 1
          x = -120;
          z = 50;
          rotateY = 10;
          opacity = 0.9;
          scale = 0.95;
          blur = 'blur(0.5px)';
          break;
        case 4: // Left 2
          x = -240;
          z = 0;
          rotateY = 20;
          opacity = 0.7;
          scale = 0.9;
          blur = 'blur(2px)';
          break;
      }

      card.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.filter = blur;
      card.style.zIndex = relativePos === 0 ? 10 : (5 - Math.abs(relativePos));
    });
  }
  

  updateChainPositions();
  

  setInterval(() => {
    currentIndex = (currentIndex + 1) % achievementsData.length;
    updateChainPositions();
  }, 3000);
  

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      currentIndex = index;
      updateChainPositions();
    });
    card.style.cursor = 'pointer';
  });
}


function createParticles() {
  const particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;

  const particleCount = 200;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = particle.style.height = Math.random() * 8 + 4 + 'px';
    particle.style.transform = 'translateY(100vh) scale(0)';
    particle.style.opacity = '0';
    particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particlesContainer.appendChild(particle);
  }
}



let ticking = false;
function handleMouseMove(e) {
  if (!ticking) {
    requestAnimationFrame(() => {
      const cursor = { x: e.clientX, y: e.clientY };
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      const deltaX = (cursor.x - centerX) / centerX;
      const deltaY = (cursor.y - centerY) / centerY;
      
      const heroContent = document.querySelector('.hero-content');
      if (heroContent) {
        heroContent.style.transform = `translateZ(0) rotateX(${deltaY * 1}deg) rotateY(${deltaX * 1}deg)`;
      }
      
      ticking = false;
    });
    ticking = true;
  }
}


function setupInteractiveElements() {
  document.querySelectorAll('.interactive-element').forEach(element => {
    element.addEventListener('mouseenter', () => {
      element.style.transform += ' translateZ(5px)';
    });
    
    element.addEventListener('mouseleave', () => {
      element.style.transform = element.style.transform.replace(' translateZ(5px)', '');
    });
  });
}


function setupVideoFallback() {
  const video = document.querySelector('.video-background');
  if (video) {
    video.addEventListener('error', () => {
 
      video.style.display = 'none';
      document.body.style.background = 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #533483 100%)';
    });
  }
}


function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}


function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });


  document.querySelectorAll('.section-animate').forEach((section) => {
    observer.observe(section);
  });
}


function setupFileUpload() {
  const fileInput = document.getElementById('fileInput');
  const uploadArea = document.getElementById('uploadArea');
  const analyzeBtn = document.getElementById('analyzeBtn');

  if (!fileInput || !uploadArea || !analyzeBtn) return;


  uploadArea.addEventListener('click', () => {
    fileInput.click();
  });


  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#f97316';
    uploadArea.style.backgroundColor = 'rgba(249, 115, 22, 0.1)';
  });

  uploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '';
    uploadArea.style.backgroundColor = '';
  });

  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '';
    uploadArea.style.backgroundColor = '';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  });


  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleFileUpload(e.target.files[0]);
    }
  });


  analyzeBtn.addEventListener('click', () => {
    if (uploadedFile) {
      analyzeResume();
    } else {
      alert('Please upload a resume first!');
    }
  });
}

let uploadedFile = null;

function handleFileUpload(file) {
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = ['.pdf', '.doc', '.docx'];
  const fileExtension = '.' + file.name.split('.').pop().toLowerCase();

  if (file.size > maxSize) {
    alert('File size must be less than 10MB');
    return;
  }

  if (!allowedTypes.includes(fileExtension)) {
    alert('Please upload a PDF, DOC, or DOCX file');
    return;
  }

  uploadedFile = file;
  
 
  const uploadArea = document.getElementById('uploadArea');
  uploadArea.innerHTML = `
    <div class="text-center space-y-4">
      <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100/20 to-green-200/20 rounded-xl">
        <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <div>
        <p class="text-xl font-semibold text-green-400">File uploaded successfully!</p>
        <p class="text-gray-300">${file.name}</p>
        <p class="text-sm text-gray-400">${(file.size / 1024 / 1024).toFixed(2)} MB</p>
      </div>
    </div>
  `;

 
  const analyzeBtn = document.getElementById('analyzeBtn');
  analyzeBtn.classList.remove('opacity-50', 'cursor-not-allowed');
  analyzeBtn.textContent = 'Analyze My Resume';
}

function analyzeResume() {
  const analyzeBtn = document.getElementById('analyzeBtn');
  analyzeBtn.innerHTML = `
    <div class="flex items-center justify-center space-x-2">
      <div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
      <span>Analyzing...</span>
    </div>
  `;


  setTimeout(() => {
    analyzeBtn.innerHTML = `
      <div class="flex items-center justify-center space-x-2">
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <span>Analysis Complete!</span>
      </div>
    `;
    
   
    setTimeout(() => {
      document.getElementById('features').scrollIntoView({
        behavior: 'smooth'
      });
    }, 1000);
  }, 3000);
}


function setupNavigation() {
  const nav = document.querySelector('nav');
  if (!nav) return;


  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  function updateActiveNav() {
    const scrollPosition = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('text-orange-400');
          link.classList.add('text-white');
          
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.remove('text-white');
            link.classList.add('text-orange-400');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav(); 
}


document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
});




function createTypingEffect() {
  const titleElement = document.querySelector('.hero-title');
  if (!titleElement) return;

  const originalText = 'Elevate Career';
  const typingSpeed = 150;
  let currentIndex = 0;

  titleElement.textContent = '';

  function typeNextCharacter() {
    if (currentIndex < originalText.length) {
      titleElement.textContent += originalText.charAt(currentIndex);
      currentIndex++;
      setTimeout(typeNextCharacter, typingSpeed);
    }
  }

 
  setTimeout(typeNextCharacter, 1000);
}


// Testimonials data
const testimonialsData = [
  {
    name: "Chandrashekhar Rao",
    role: "Senior Software Engineer",
    location: "Bangalore",
    content: "ElevateCareer has transformed my career trajectory. The AI-powered mock interviews were incredibly realistic, and the personalized feedback helped me identify and improve my weak areas. I landed my dream job at a top tech company with a 40% salary increase!",
    avatar: "C"
  },
  {
    name: "Arpad Czimbalmos",
    role: "Product Owner",
    location: "US",
    content: "The platform's AI-driven career guidance was spot-on. It analyzed my skills and suggested career paths I hadn't considered. The resume optimization feature alone increased my interview callbacks by 300%. Highly recommended!",
    avatar: "A"
  },
  {
    name: "Jeff Henry",
    role: "Product Manager",
    location: "US",
    content: "As someone transitioning into product management, ElevateCareer's structured learning paths and AI mentorship were invaluable. The mock interviews prepared me for real scenarios, and I successfully made the career switch with confidence.",
    avatar: "J"
  },
  {
    name: "Drew Edwards",
    role: "Senior Software Engineer",
    location: "US",
    content: "The coding challenges and technical interview prep on ElevateCareer are exceptional. The AI feedback on my solutions helped me improve my problem-solving approach. I aced multiple interviews and now work at a leading FAANG company.",
    avatar: "D"
  },
  {
    name: "Vikrant Dhawan",
    role: "VP of Data Science",
    location: "Wells Fargo",
    content: "ElevateCareer's data science track is comprehensive and practical. The hands-on projects and AI-powered skill assessments gave me the confidence to pursue leadership roles. The platform's industry connections opened doors I didn't know existed.",
    avatar: "V"
  },
  {
    name: "Ritesh Joshi",
    role: "Co-Founder & CEO",
    location: "Anyaudit.in",
    content: "As an entrepreneur, I used ElevateCareer to build my technical team. The candidate screening tools and skill verification features helped us hire top talent efficiently. It's now an integral part of our recruitment process.",
    avatar: "R"
  },
  {
    name: "Vaishnavi Paturu",
    role: "Product Owner",
    location: "Oragano Urban Living",
    content: "The communication skills training on ElevateCareer was transformative. The AI-powered feedback on my presentation and leadership skills helped me excel in product management. I successfully led multiple high-impact projects.",
    avatar: "V"
  }
];


let currentTestimonialIndex = 0;
let testimonialsAutoSwap;


function initTestimonialsCarousel() {
  const container = document.getElementById('testimonials-container');
  const dotsContainer = document.getElementById('testimonials-dots');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');

  if (!container || !dotsContainer || !prevBtn || !nextBtn) return;

  container.innerHTML = '';
  dotsContainer.innerHTML = '';

 
  testimonialsData.forEach((testimonial, index) => {
    const dot = document.createElement('div');
    dot.className = `testimonial-dot ${index === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToTestimonial(index));
    dotsContainer.appendChild(dot);

 
    if (index < 2) {
      const card = createTestimonialCard(testimonial, index);
      container.appendChild(card);
    }
  });


  prevBtn.addEventListener('click', prevTestimonial);
  nextBtn.addEventListener('click', nextTestimonial);

 
  startTestimonialsAutoSwap();
}

function createTestimonialCard(testimonial, index) {
  const card = document.createElement('div');
  card.className = 'testimonial-card p-8 shadow-2xl transition-all duration-500';
  card.style.transformStyle = 'preserve-3d';

  const gradientClasses = [
    'from-orange-400 to-red-500',
    'from-blue-400 to-purple-500',
    'from-green-400 to-teal-500',
    'from-purple-400 to-pink-500',
    'from-indigo-400 to-blue-500',
    'from-teal-400 to-cyan-500',
    'from-pink-400 to-rose-500'
  ];

  const gradientClass = gradientClasses[index % gradientClasses.length];

  card.innerHTML = `
    <div class="flex items-center space-x-4 mb-6">
      <div class="w-16 h-16 bg-gradient-to-br ${gradientClass} rounded-full flex items-center justify-center shadow-lg">
        <span class="text-white font-bold text-xl">${testimonial.avatar}</span>
      </div>
      <div>
        <h4 class="font-bold text-xl text-white">${testimonial.name}</h4>
        <p class="text-sm text-orange-400 font-medium">${testimonial.role}</p>
        <p class="text-xs text-gray-400">${testimonial.location}</p>
      </div>
    </div>
    <p class="section-text text-lg leading-relaxed text-gray-300 italic">"${testimonial.content}"</p>
  `;

  return card;
}

function updateTestimonialsDisplay() {
  const container = document.getElementById('testimonials-container');
  const dots = document.querySelectorAll('.testimonial-dot');

  if (!container) return;


  container.innerHTML = '';


  for (let i = 0; i < 2; i++) {
    const testimonialIndex = (currentTestimonialIndex + i) % testimonialsData.length;
    const card = createTestimonialCard(testimonialsData[testimonialIndex], i);
    container.appendChild(card);
  }

 
  dots.forEach((dot, index) => {
    const isActive = index >= currentTestimonialIndex && index < currentTestimonialIndex + 2;
    dot.classList.toggle('active', isActive);
  });
}

function goToTestimonial(index) {
  currentTestimonialIndex = index;
  updateTestimonialsDisplay();
  resetTestimonialsAutoSwap();
}

function nextTestimonial() {
  currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonialsData.length;
  updateTestimonialsDisplay();
  resetTestimonialsAutoSwap();
}

function prevTestimonial() {
  currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonialsData.length) % testimonialsData.length;
  updateTestimonialsDisplay();
  resetTestimonialsAutoSwap();
}

function startTestimonialsAutoSwap() {
  testimonialsAutoSwap = setInterval(() => {
    nextTestimonial();
  }, 4000); // 4 seconds
}

function resetTestimonialsAutoSwap() {
  clearInterval(testimonialsAutoSwap);
  startTestimonialsAutoSwap();
}


const header = document.querySelector('.premium-header');
const hero = document.getElementById('hero');

function handleScroll() {
  if (!hero || !header) return;

  const heroRect = hero.getBoundingClientRect();
  const isHeroVisible = heroRect.bottom > 0 && heroRect.top < window.innerHeight;

  if (isHeroVisible) {
    header.style.transform = 'translateY(0)';
  } else {
    header.style.transform = 'translateY(-100%)';
  }
}

window.addEventListener('scroll', handleScroll);


function handleMissingElements() {
  const requiredElements = [
    'carousel',
    'indicators',
    'cards-container',
    'nav-dots',
    'achievements-chain',
    'particles',
    'testimonials-container',
    'testimonials-dots',
    'prev-testimonial',
    'next-testimonial'
  ];

  requiredElements.forEach(id => {
    const element = document.getElementById(id);
    if (!element) {
      console.warn(`Missing element with id: ${id}`);
    }
  });
}
