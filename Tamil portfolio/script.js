// ===== PORTFOLIO JAVASCRIPT =====

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', function() {
  navLinks.classList.toggle('active');
  this.classList.toggle('active');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerHeight = document.querySelector('header') ? 80 : 0;
      const targetPosition = targetElement.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      navLinks.classList.remove('active');
      menuToggle.classList.remove('active');
    }
  });
});

// Animate progress bars when they come into view
const progressBars = document.querySelectorAll('.progress');
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px 0px -100px 0px'
};

const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const progressBar = entry.target;
      const width = progressBar.getAttribute('data-width');
      
      // Animate the progress bar
      setTimeout(() => {
        progressBar.style.width = width + '%';
      }, 100);
      
      // Unobserve after animation
      progressObserver.unobserve(progressBar);
    }
  });
}, observerOptions);

progressBars.forEach(bar => {
  progressObserver.observe(bar);
});

// Typing effect for hero section
const typingText = document.getElementById('typing-text');
const texts = [
  "I build web applications and machine learning models",
  "I'm passionate about AI and Data Science",
  "I create responsive and user-friendly websites",
  "I turn ideas into innovative solutions"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function type() {
  const currentText = texts[textIndex];
  
  if (isDeleting) {
    typingText.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typingText.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }
  
  // Add cursor effect
  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    typingSpeed = 2000; // Pause at end
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    typingSpeed = 500; // Pause before new text
  }
  
  setTimeout(type, typingSpeed);
}

// Start typing effect when page loads
window.addEventListener('load', () => {
  setTimeout(type, 1000);
});

// Form submission handler
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  
  // Validate form
  if (!name || !email || !subject || !message) {
    showNotification('Please fill in all fields', 'error');
    return;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showNotification('Please enter a valid email address', 'error');
    return;
  }
  
  // In a real application, you would send this data to a server
  console.log('Form submitted:', { name, email, subject, message });
  
  // Show success message
  showNotification('Thank you for your message! I will get back to you soon.', 'success');
  
  // Reset form
  this.reset();
  
  // Add animation to button
  const submitBtn = this.querySelector('.btn');
  submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
  submitBtn.style.background = 'linear-gradient(135deg, #43e97b, #38f9d7)';
  
  setTimeout(() => {
    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    submitBtn.style.background = '';
  }, 3000);
});

// Notification system
function showNotification(message, type = 'success') {
  // Remove existing notifications
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
    <span>${message}</span>
  `;
  
  // Add styles
  Object.assign(notification.style, {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '16px 24px',
    background: type === 'success' ? 'linear-gradient(135deg, #43e97b, #38f9d7)' : 'linear-gradient(135deg, #ff6584, #ff4757)',
    color: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
    zIndex: '10000',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    animation: 'slideInRight 0.5s ease, slideOutRight 0.5s ease 3s',
    maxWidth: '400px'
  });
  
  document.body.appendChild(notification);
  
  // Remove after 3.5 seconds
  setTimeout(() => {
    notification.remove();
  }, 3500);
}

// Add notification animations to stylesheet
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Highlight active section in sidebar navigation
const sections = document.querySelectorAll('section');
const sidebarNavLinks = document.querySelectorAll('.sidebar-nav a');

function highlightActiveSection() {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const scrollPosition = window.scrollY + 200;
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  sidebarNavLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', highlightActiveSection);

// Scroll to top button
const scrollBtn = document.getElementById('scrollBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.add('visible');
  } else {
    scrollBtn.classList.remove('visible');
  }
  
  // Add shadow to header on scroll
  const header = document.querySelector('header');
  if (header) {
    if (window.scrollY > 100) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = '';
    }
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Animate elements on scroll
const animateOnScrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      animateOnScrollObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

// Observe elements for animation
document.querySelectorAll('.skill-card, .project-card, .certification-card, .highlight-box, .stat').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  animateOnScrollObserver.observe(el);
});

// Counter animation for stats
const statNumbers = document.querySelectorAll('.stat h3');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const text = target.textContent;
      
      // Check if it's a number
      if (!isNaN(text.replace('+', ''))) {
        const finalValue = parseInt(text.replace('+', ''));
        const hasPlus = text.includes('+');
        let currentValue = 0;
        const increment = finalValue / 50;
        const duration = 1500;
        const stepTime = duration / 50;
        
        const counter = setInterval(() => {
          currentValue += increment;
          if (currentValue >= finalValue) {
            target.textContent = finalValue + (hasPlus ? '+' : '');
            clearInterval(counter);
          } else {
            target.textContent = Math.floor(currentValue) + (hasPlus ? '+' : '');
          }
        }, stepTime);
        
        counterObserver.unobserve(target);
      }
    }
  });
}, {
  threshold: 0.5
});

statNumbers.forEach(stat => {
  counterObserver.observe(stat);
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const homeSection = document.querySelector('.home-section');
  
  if (homeSection && scrolled < homeSection.offsetHeight) {
    const parallaxElements = homeSection.querySelectorAll('.text-content, .home-image');
    parallaxElements.forEach(el => {
      const speed = 0.5;
      el.style.transform = `translateY(${scrolled * speed}px)`;
    });
  }
});

// Add tilt effect to project cards
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// Add cursor trail effect (optional - can be enabled)
const createCursorTrail = () => {
  const trail = [];
  const trailLength = 20;
  
  document.addEventListener('mousemove', (e) => {
    const dot = document.createElement('div');
    dot.className = 'cursor-trail';
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    
    Object.assign(dot.style, {
      position: 'fixed',
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: 'rgba(108, 99, 255, 0.5)',
      pointerEvents: 'none',
      zIndex: '9999',
      transition: 'transform 0.1s ease, opacity 0.5s ease',
      transform: 'scale(1)'
    });
    
    document.body.appendChild(dot);
    trail.push(dot);
    
    setTimeout(() => {
      dot.style.transform = 'scale(0)';
      dot.style.opacity = '0';
    }, 10);
    
    setTimeout(() => {
      dot.remove();
    }, 500);
    
    if (trail.length > trailLength) {
      const oldDot = trail.shift();
      if (oldDot && oldDot.parentNode) {
        oldDot.remove();
      }
    }
  });
};

// Uncomment to enable cursor trail
// createCursorTrail();

// Preloader (optional)
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }
});

// Add loading animation for images
const images = document.querySelectorAll('img');
images.forEach(img => {
  img.addEventListener('load', function() {
    this.style.opacity = '1';
  });
  
  // Set initial opacity
  img.style.opacity = '0';
  img.style.transition = 'opacity 0.5s ease';
});

// Console message (Easter egg)
console.log('%c👋 Hello, Developer!', 'font-size: 20px; color: #6c63ff; font-weight: bold;');
console.log('%cInterested in the code? Check out my GitHub!', 'font-size: 14px; color: #666;');
console.log('%c🚀 https://github.com/TAMILSELVI270405', 'font-size: 14px; color: #43e97b; font-weight: bold;');

// Performance optimization - Lazy load images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      }
    });
  });
  
  // To use lazy loading, add data-src attribute to images in HTML
  // and change src to a placeholder
  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
  // Press 'H' to go to home
  if (e.key === 'h' || e.key === 'H') {
    document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
  }
  
  // Press 'C' to go to contact
  if (e.key === 'c' || e.key === 'C') {
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  }
  
  // Press ESC to close mobile menu
  if (e.key === 'Escape') {
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
  }
});

// Add smooth reveal animation to timeline items
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, index * 100);
      timelineObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2
});

timelineItems.forEach(item => {
  timelineObserver.observe(item);
});

// Initialize all animations on page load
window.addEventListener('DOMContentLoaded', () => {
  console.log('Portfolio loaded successfully! ✨');
  
  // Set initial active state
  highlightActiveSection();
  
  // Add entrance animation to hero section
  const homeSection = document.querySelector('.home-section');
  if (homeSection) {
    homeSection.style.opacity = '0';
    setTimeout(() => {
      homeSection.style.transition = 'opacity 1s ease';
      homeSection.style.opacity = '1';
    }, 100);
  }
});

// Add right-click protection (optional - uncomment to enable)
// document.addEventListener('contextmenu', (e) => {
//   e.preventDefault();
//   showNotification('Right-click is disabled on this website', 'error');
// });

// Prevent text selection on specific elements (optional)
// document.querySelectorAll('.sidebar, .navbar').forEach(el => {
//   el.style.userSelect = 'none';
// });