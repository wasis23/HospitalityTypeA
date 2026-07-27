document.addEventListener('DOMContentLoaded', () => {
  // CONFIGURATION
  const WA_NUMBER = "6282136009000"; // Replace with client's WhatsApp number

  // STICKY NAVBAR
  const header = document.querySelector('header');
  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('navbar-scrolled');
    } else {
      header.classList.remove('navbar-scrolled');
    }
  };
  
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Run once in case user loads page scrolled down

  // MOBILE MENU TOGGLE
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIconOpen.classList.add('hidden');
        menuIconClose.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent scroll under menu
      } else {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
        document.body.style.overflow = '';
      }
    });

    // Close menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
        document.body.style.overflow = '';
      });
    });
  }

  // ACCORDION FAQ
  const faqItems = document.querySelectorAll('.accordion-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items first
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      // Toggle active state for clicked item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // DATE PICKER AUTO-SETUP
  const checkinInput = document.getElementById('checkin-date');
  const checkoutInput = document.getElementById('checkout-date');
  const guestSelect = document.getElementById('guest-count');
  const checkRoomsBtn = document.getElementById('btn-check-kamar');

  if (checkinInput && checkoutInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const formatDate = (date) => {
      const year = date.getFullYear();
      let month = date.getMonth() + 1;
      let day = date.getDate();
      if (month < 10) month = '0' + month;
      if (day < 10) day = '0' + day;
      return `${year}-${month}-${day}`;
    };

    checkinInput.value = formatDate(today);
    checkinInput.min = formatDate(today);
    checkoutInput.value = formatDate(tomorrow);
    checkoutInput.min = formatDate(tomorrow);

    checkinInput.addEventListener('change', () => {
      const checkinDate = new Date(checkinInput.value);
      const nextDay = new Date(checkinDate);
      nextDay.setDate(nextDay.getDate() + 1);
      checkoutInput.min = formatDate(nextDay);
      if (new Date(checkoutInput.value) <= checkinDate) {
        checkoutInput.value = formatDate(nextDay);
      }
    });

    if (checkRoomsBtn) {
      checkRoomsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const checkinVal = checkinInput.value;
        const checkoutVal = checkoutInput.value;
        const guestVal = guestSelect ? guestSelect.value : "1";
        
        // Format date to local readable format (e.g. DD-MM-YYYY)
        const formatLocal = (dateStr) => {
          if (!dateStr) return "";
          const parts = dateStr.split('-');
          if (parts.length === 3) {
            return `${parts[2]}/${parts[1]}/${parts[0]}`;
          }
          return dateStr;
        };

        const checkinFormatted = formatLocal(checkinVal);
        const checkoutFormatted = formatLocal(checkoutVal);

        const message = `Halo Admin, saya mau cek ketersediaan kamar di Griya Oasis untuk Tgl ${checkinFormatted} - ${checkoutFormatted} untuk ${guestVal} orang.`;
        const encodedMessage = encodeURIComponent(message);
        
        window.open(`https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodedMessage}`, '_blank');
      });
    }
  }

  // DYNAMIC WHATSAPP URL GENERATION FOR STATIC CTA BUTTONS
  const waLinks = document.querySelectorAll('[data-wa-message]');
  waLinks.forEach(link => {
    const message = link.getAttribute('data-wa-message');
    const encodedMessage = encodeURIComponent(message);
    link.href = `https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=${encodedMessage}`;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });

  // LIGHTBOX / GALLERY VIEWER
  const images = document.querySelectorAll('[data-lightbox]');
  if (images.length > 0) {
    // Create lightbox overlay elements dynamically
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox-modal';
    lightbox.className = 'fixed inset-0 z-[100] bg-black/95 backdrop-blur-md hidden items-center justify-center p-4 transition-all duration-300 opacity-0';
    lightbox.innerHTML = `
      <button id="lightbox-close" class="absolute top-6 right-6 text-white/70 hover:text-amber-400 transition-colors focus:outline-none p-2 rounded-full hover:bg-white/10" aria-label="Close Lightbox">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <button id="lightbox-prev" class="absolute left-4 sm:left-6 text-white/70 hover:text-amber-400 transition-colors focus:outline-none p-2 rounded-full hover:bg-white/10" aria-label="Previous Image">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 sm:h-10 w-8 sm:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button id="lightbox-next" class="absolute right-4 sm:right-6 text-white/70 hover:text-amber-400 transition-colors focus:outline-none p-2 rounded-full hover:bg-white/10" aria-label="Next Image">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 sm:h-10 w-8 sm:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <div class="max-w-4xl max-h-[85vh] flex flex-col items-center select-none" id="lightbox-content">
        <img id="lightbox-img" class="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl transition-transform duration-300 scale-95" src="" alt="Enlarged View">
        <p id="lightbox-caption" class="text-gray-300 text-base mt-4 font-medium tracking-wide text-center"></p>
      </div>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('#lightbox-img');
    const lightboxCaption = lightbox.querySelector('#lightbox-caption');
    const closeBtn = lightbox.querySelector('#lightbox-close');
    const prevBtn = lightbox.querySelector('#lightbox-prev');
    const nextBtn = lightbox.querySelector('#lightbox-next');
    const lightboxContent = lightbox.querySelector('#lightbox-content');
    let currentIndex = 0;

    const showImage = (index) => {
      currentIndex = index;
      const img = images[currentIndex];
      const srcVal = img.getAttribute('src') || img.getAttribute('data-src');
      const captionVal = img.getAttribute('alt') || `Foto Properti ${currentIndex + 1}`;
      
      lightboxImg.src = srcVal;
      lightboxCaption.textContent = captionVal;
      
      // Open modal
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      setTimeout(() => {
        lightbox.classList.add('opacity-100');
        lightboxImg.classList.remove('scale-95');
        lightboxImg.classList.add('scale-100');
      }, 10);
    };

    const closeLightbox = () => {
      lightbox.classList.remove('opacity-100');
      lightboxImg.classList.remove('scale-100');
      lightboxImg.classList.add('scale-95');
      setTimeout(() => {
        lightbox.classList.add('hidden');
        lightbox.classList.remove('flex');
      }, 300);
    };

    images.forEach((img, index) => {
      img.style.cursor = 'pointer';
      // Prevent browser default behavior and show lightbox
      img.addEventListener('click', (e) => {
        e.preventDefault();
        showImage(index);
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.id === 'lightbox-content') {
        closeLightbox();
      }
    });

    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      let prevIndex = currentIndex - 1;
      if (prevIndex < 0) prevIndex = images.length - 1;
      showImage(prevIndex);
    });

    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      let nextIndex = currentIndex + 1;
      if (nextIndex >= images.length) nextIndex = 0;
      showImage(nextIndex);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevBtn.click();
      if (e.key === 'ArrowRight') nextBtn.click();
    });
  }

  // Active Link Navigation Highlighting on Scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href*=${sectionId}]`);
      
      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('text-amber-400');
          navLink.classList.remove('text-gray-300');
        } else {
          navLink.classList.remove('text-amber-400');
          navLink.classList.add('text-gray-300');
        }
      }
    });
  });
});
