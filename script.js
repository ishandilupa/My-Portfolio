document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Mobile Menu Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileToggleIcon = mobileToggle ? mobileToggle.querySelector('i') : null;

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle('active');
      
      // Update toggle icon if lucide is loaded
      if (mobileToggleIcon && typeof lucide !== 'undefined') {
        const isActive = mobileMenu.classList.contains('active');
        mobileToggleIcon.setAttribute('data-lucide', isActive ? 'x' : 'menu');
        lucide.createIcons({
          attrs: {
            class: 'icon-md'
          },
          nameList: [isActive ? 'x' : 'menu']
        });
      }
    });

    // Close menu when clicking links
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        if (mobileToggleIcon && typeof lucide !== 'undefined') {
          mobileToggleIcon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        if (mobileMenu.classList.contains('active')) {
          mobileMenu.classList.remove('active');
          if (mobileToggleIcon && typeof lucide !== 'undefined') {
            mobileToggleIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
          }
        }
      }
    });
  }

  // 3. Scroll Reveal Animation using Intersection Observer
  const scrollAnimateElements = document.querySelectorAll('.scroll-animate');
  
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        // Once animated, we don't need to track it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15, // Trigger when 15% of the element is visible
    rootMargin: '0px 0px -50px 0px' // Offset slightly before viewport edge
  });

  scrollAnimateElements.forEach(el => {
    revealOnScroll.observe(el);
  });

  // 4. Smooth Navigation Scroll & Active link highlight on scroll
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  const highlightNav = () => {
    let scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        const currentId = section.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav);

  // 5. Contact Form Submission Handling
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const senderName = document.getElementById('senderName');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form values
      const fullName = document.getElementById('fullName').value.trim();
      const emailAddress = document.getElementById('emailAddress').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      // Basic local validation check
      if (!fullName || !emailAddress || !subject || !message) {
        alert('Please fill out all fields before sending.');
        return;
      }

      // Display loading state on submit button
      const submitBtn = contactForm.querySelector('.btn-submit');
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span>Sending...</span>
        <div class="spinner"></div>
      `;

      // CSS for spinner inside button
      const style = document.createElement('style');
      style.innerHTML = `
        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `;
      document.head.appendChild(style);

      // Simulate a network request delay (1.2 seconds)
      setTimeout(() => {
        // Set visitor's name in the success card
        if (senderName) {
          senderName.textContent = fullName;
        }

        // Hide form and show success display
        contactForm.classList.add('hidden');
        formSuccess.classList.remove('hidden');

        // Reset submit button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;

        // Clean up the dynamically added spinner stylesheet
        document.head.removeChild(style);
      }, 1200);
    });
  }

  // 6. Reset Form Handler
  if (resetFormBtn && contactForm && formSuccess) {
    resetFormBtn.addEventListener('click', () => {
      // Clear all inputs
      contactForm.reset();
      
      // Toggle visibility back to form
      formSuccess.classList.add('hidden');
      contactForm.classList.remove('hidden');
    });
  }
});
