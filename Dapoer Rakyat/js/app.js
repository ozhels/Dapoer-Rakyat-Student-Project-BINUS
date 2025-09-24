// app.js - Complete file with all responsive functionality
// For Simply Recipes website

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // ====================================
  // Navigation Functionality
  // ====================================
  const navBtn = document.querySelector('.nav-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (navBtn) {
    // Toggle navigation menu when hamburger button is clicked
    navBtn.addEventListener('click', function() {
      navLinks.classList.toggle('show-links');
    });
    
    // Close navigation when clicking outside of nav
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navLinks?.contains(event.target) || navBtn?.contains(event.target);
      if (!isClickInsideNav && navLinks?.classList.contains('show-links')) {
        navLinks.classList.remove('show-links');
      }
    });
    
    // Close navigation when a link is clicked (mobile)
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
          navLinks.classList.remove('show-links');
        }
      });
    });
  }

  // Set active navigation link based on current page
  const currentPage = window.location.pathname;
  const navLinkElements = document.querySelectorAll('.nav-link');
  
  navLinkElements.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentPage.includes(linkPath) && linkPath !== 'index.html') {
      link.classList.add('active');
    } else if (currentPage.endsWith('/') && linkPath === 'index.html') {
      link.classList.add('active');
    }
  });
  
  // ====================================
  // Image Slider Functionality
  // ====================================
  const sliderContainer = document.querySelector('.slider-container');
  
  if (sliderContainer) {
    const sliderWrapper = document.querySelector('.slider-wrapper');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const indicators = document.querySelectorAll('.indicator');
    
    // Initialize state
    let currentSlide = 0;
    const slideWidth = 100; // Width in percentage
    
    // Function to update slider position
    function updateSlidePosition() {
      if (sliderWrapper) {
        sliderWrapper.style.transform = `translateX(-${currentSlide * slideWidth}%)`;
        
        // Update indicators
        indicators.forEach((indicator, index) => {
          if (index === currentSlide) {
            indicator.classList.add('active');
          } else {
            indicator.classList.remove('active');
          }
        });
      }
    }
    
    // Navigate to next slide
    function nextSlide() {
      if (slides && slides.length > 0) {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlidePosition();
      }
    }
    
    // Navigate to previous slide
    function prevSlide() {
      if (slides && slides.length > 0) {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlidePosition();
      }
    }
    
    // Set up button navigation
    if (nextBtn && prevBtn) {
      nextBtn.addEventListener('click', nextSlide);
      prevBtn.addEventListener('click', prevSlide);
    }
    
    // Set up indicator buttons
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => {
        currentSlide = index;
        updateSlidePosition();
      });
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      }
    });
    
    // Add touch swipe functionality for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    sliderContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    sliderContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
      // Set threshold for swipe detection
      const threshold = 50;
      
      if (touchEndX - touchStartX > threshold) {
        // Swipe right (go to previous slide)
        prevSlide();
      } else if (touchStartX - touchEndX > threshold) {
        // Swipe left (go to next slide)
        nextSlide();
      }
    }
    
    // Auto-play slider (uncomment to enable)
    // let slideInterval = setInterval(nextSlide, 5000);
    
    // Pause auto-play on hover or touch (if auto-play is enabled)
    // sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
    // sliderContainer.addEventListener('mouseleave', () => slideInterval = setInterval(nextSlide, 5000));
    // sliderContainer.addEventListener('touchstart', () => clearInterval(slideInterval));
    // sliderContainer.addEventListener('touchend', () => slideInterval = setInterval(nextSlide, 5000));
    
    // Initialize the slider
    updateSlidePosition();
  }
  
  // ====================================
  // Image Optimization
  // ====================================
  const images = document.querySelectorAll('img');
  
  images.forEach(img => {
    // Add lazy loading to images
    if (!img.hasAttribute('loading')) {
      img.setAttribute('loading', 'lazy');
    }
    
    // Handle image load errors
    img.addEventListener('error', function() {
      // Option 1: Hide broken images
      // this.style.display = 'none';
      
      // Option 2: Replace with placeholder (uncomment to use)
      // this.src = './assets/placeholder.png';
      console.log('Image failed to load:', this.src);
    });
  });
  
  // ====================================
  // Form Handling
  // ====================================
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    // Form validation and submission handling
    form.addEventListener('submit', function(e) {
      const requiredFields = form.querySelectorAll('[required]');
      let isValid = true;
      
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          // Add error highlighting (add 'error' class in CSS)
          field.classList.add('error');
        } else {
          field.classList.remove('error');
        }
      });
      
      // Simple form validation
      if (!isValid) {
        e.preventDefault();
        // Optionally show error message
        const errorElement = form.querySelector('.form-alert');
        if (errorElement) {
          errorElement.textContent = 'Please fill in all required fields';
          errorElement.style.display = 'block';
        }
      }
    });
    
    // Improve mobile input experience
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      // Scroll to input on mobile when focused
      input.addEventListener('focus', function() {
        if (window.innerWidth < 768) {
          setTimeout(() => {
            this.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 300);
        }
      });
      
      // Remove error class when user starts typing
      input.addEventListener('input', function() {
        this.classList.remove('error');
        // Hide error message when user starts typing
        const errorElement = form.querySelector('.form-alert');
        if (errorElement) {
          errorElement.style.display = 'none';
        }
      });
    });
  });
  
  // ====================================
  // Dynamic Footer Year
  // ====================================
  const yearElement = document.getElementById('date');
  if (yearElement) {
    yearElement.innerHTML = new Date().getFullYear();
  }
  
  // ====================================
  // Responsive Behavior Management
  // ====================================
  function handleResize() {
    // Reset navigation menu on larger screens
    if (window.innerWidth >= 992 && navLinks) {
      navLinks.classList.remove('show-links');
    }
    
    // Adjust recipe images based on screen width
    const recipeImages = document.querySelectorAll('.recipe-img');
    if (window.innerWidth < 576) {
      recipeImages.forEach(img => {
        img.style.height = '12rem';
      });
    } else if (window.innerWidth >= 1200) {
      recipeImages.forEach(img => {
        img.style.height = '15rem';
      });
    } else {
      recipeImages.forEach(img => {
        img.style.height = '10rem';
      });
    }
  }
  
  // Listen for resize events
  window.addEventListener('resize', handleResize);
  
  // Run resize handler on page load
  handleResize();
  
  // ====================================
  // Smooth Scrolling
  // ====================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href !== "#" && href.startsWith('#')) {
        e.preventDefault();
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
          // Smooth scroll to element
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Update URL without page reload (optional)
          history.pushState(null, null, href);
        }
      }
    });
  });
  
  // ====================================
  // Page Load Animations (optional)
  // ====================================
  // Add fade-in effect to page content
  const pageContent = document.querySelector('.page');
  if (pageContent) {
    pageContent.style.opacity = '0';
    pageContent.style.transition = 'opacity 0.5s ease';
    
    // Trigger animation after a small delay
    setTimeout(() => {
      pageContent.style.opacity = '1';
    }, 100);
  }
});


// Script untuk slider otomatis
document.addEventListener('DOMContentLoaded', function() {
  const sliderWrapper = document.querySelector('.slider-wrapper');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  const indicators = document.querySelectorAll('.indicator');
  
  // Jumlah slide
  const slideCount = slides.length;
  
  // Index slide aktif
  let activeSlide = 0;
  let slideInterval;
  const autoSlideDelay = 5000; // 5 detik per slide
  
  // Fungsi untuk menampilkan slide tertentu
  function showSlide(index) {
    // Pastikan index dalam rentang yang valid
    if (index < 0) {
      activeSlide = slideCount - 1;
    } else if (index >= slideCount) {
      activeSlide = 0;
    } else {
      activeSlide = index;
    }
    
    // Update posisi slider
    sliderWrapper.style.transform = `translateX(-${activeSlide * 100}%)`;
    
    // Update indikator yang aktif
    indicators.forEach((indicator, i) => {
      if (i === activeSlide) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
  }
  
  // Fungsi untuk slide berikutnya
  function nextSlide() {
    showSlide(activeSlide + 1);
  }
  
  // Fungsi untuk slide sebelumnya
  function prevSlide() {
    showSlide(activeSlide - 1);
  }
  
  // Fungsi untuk memulai slider otomatis
  function startAutoSlide() {
    // Bersihkan interval yang ada jika ada
    if (slideInterval) {
      clearInterval(slideInterval);
    }
    // Buat interval baru
    slideInterval = setInterval(nextSlide, autoSlideDelay);
  }
  
  // Fungsi untuk menghentikan slider otomatis
  function stopAutoSlide() {
    clearInterval(slideInterval);
  }
  
  // Tambahkan event listener untuk tombol navigasi
  prevBtn.addEventListener('click', () => {
    prevSlide();
    // Hentikan sementara slider otomatis saat pengguna berinteraksi
    stopAutoSlide();
    // Mulai kembali setelah pengguna selesai berinteraksi
    setTimeout(startAutoSlide, autoSlideDelay);
  });
  
  nextBtn.addEventListener('click', () => {
    nextSlide();
    // Hentikan sementara slider otomatis saat pengguna berinteraksi
    stopAutoSlide();
    // Mulai kembali setelah pengguna selesai berinteraksi
    setTimeout(startAutoSlide, autoSlideDelay);
  });
  
  // Tambahkan event listener untuk indikator
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      showSlide(index);
      // Hentikan sementara slider otomatis saat pengguna berinteraksi
      stopAutoSlide();
      // Mulai kembali setelah pengguna selesai berinteraksi
      setTimeout(startAutoSlide, autoSlideDelay);
    });
  });
  
  // Tambahkan event listener saat kursor masuk dan keluar dari slider
  const sliderContainer = document.querySelector('.slider-container');
  sliderContainer.addEventListener('mouseenter', stopAutoSlide);
  sliderContainer.addEventListener('mouseleave', startAutoSlide);
  
  // Inisialisasi slider: tampilkan slide pertama dan mulai otomatisasi
  showSlide(0);
  startAutoSlide();
});

// =====================
// Recipe Data for Search
// =====================
const recipeData = [
  {
    title: 'Nasi Goreng',
    description: "Indonesia's famous fried rice dish",
    image: './assets/nasigoreng.jpg',
    link: 'tag-nasigoreng.html',
  },
  {
    title: 'Rendang',
    description: 'Rich and tender coconut beef stew',
    image: './assets/rendang.webp',
    link: 'tag-rendang.html',
  },
  {
    title: 'Sate',
    description: 'Skewered and grilled meat with sauces',
    image: './assets/sate.jpeg',
    link: 'tag-sate.html',
  },
  {
    title: 'Gado-gado',
    description: 'Vegetable salad with peanut sauce',
    image: './assets/Gado-gado.jpg',
    link: 'tag-gado-gado.html',
  },
  {
    title: 'Soto',
    description: 'Traditional Indonesian soup dishes',
    image: './assets/soto-ayam.jpg',
    link: 'tag-soto.html',
  },
  {
    title: 'Bakso',
    description: 'Indonesian meatball soup',
    image: './assets/bakso.jpeg',
    link: 'tag-bakso.html',
  },
];

const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('#search-input');
const dropdown = document.querySelector('.search-dropdown');

// Show dropdown results as you type
searchInput.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase().trim();
  if (!searchTerm) {
    dropdown.classList.remove('active');
    dropdown.innerHTML = '';
    return;
  }
  const matches = recipeData.filter(recipe =>
    recipe.title.toLowerCase().includes(searchTerm) ||
    recipe.description.toLowerCase().includes(searchTerm)
  );
  if (matches.length === 0) {
    dropdown.innerHTML = '<div class="dropdown-item">No recipes found.</div>';
    dropdown.classList.add('active');
    return;
  }
  dropdown.innerHTML = matches.map(recipe => `
    <div class="dropdown-item" data-link="${recipe.link}">
      <img src="${recipe.image}" alt="${recipe.title}" class="dropdown-img" />
      <span class="dropdown-title">${recipe.title}</span>
    </div>
  `).join('');
  dropdown.classList.add('active');
});

// Navigate to recipe on click
if (dropdown) {
  dropdown.addEventListener('click', (e) => {
    const item = e.target.closest('.dropdown-item[data-link]');
    if (item) {
      window.location.href = item.getAttribute('data-link');
    }
  });
}

// Hide dropdown when clicking outside
window.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target) && e.target !== searchInput) {
    dropdown.classList.remove('active');
  }
});

// Prevent form submit from reloading page
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const inputValue = searchInput.value.trim().toLowerCase();
  if (!inputValue) return;
  // Try to find an exact match (case-insensitive) for the recipe name
  const match = recipeData.find(recipe => recipe.title.toLowerCase() === inputValue);
  if (match) {
    window.location.href = match.link;
    return;
  }
  // If no exact match, do nothing (or show a message if desired)
});

