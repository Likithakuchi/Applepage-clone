document.addEventListener('DOMContentLoaded', () => {
  
  // --- Navigation Header Scroll Styling ---
  const header = document.getElementById('global-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Hamburger Menu ---
  const menuToggle = document.querySelector('.menu-toggle');
  const body = document.body;

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    body.classList.toggle('menu-open');
    
    // Close overlays if opening menu
    if (!isExpanded) {
      closeSearch();
      closeBag();
    }
  });

  // --- Search Overlay Toggle ---
  const searchBtn = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input');

  searchBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (searchOverlay.classList.contains('active')) {
      closeSearch();
    } else {
      openSearch();
    }
  });

  function openSearch() {
    searchOverlay.classList.add('active');
    closeBag();
    // Close mobile menu if open
    if (body.classList.contains('menu-open')) {
      menuToggle.setAttribute('aria-expanded', 'false');
      body.classList.remove('menu-open');
    }
    setTimeout(() => {
      searchInput.focus();
    }, 100);
  }

  function closeSearch() {
    searchOverlay.classList.remove('active');
  }

  // --- Shopping Bag Dropdown Toggle ---
  const bagBtn = document.getElementById('bag-btn');
  const bagDropdown = document.getElementById('bag-dropdown');

  bagBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (bagDropdown.classList.contains('active')) {
      closeBag();
    } else {
      openBag();
    }
  });

  function openBag() {
    bagDropdown.classList.add('active');
    closeSearch();
  }

  function closeBag() {
    bagDropdown.classList.remove('active');
  }

  // Close dropdowns & overlay on click outside
  document.addEventListener('click', (e) => {
    if (searchOverlay.classList.contains('active') && !searchOverlay.contains(e.target) && e.target !== searchBtn) {
      closeSearch();
    }
    if (bagDropdown.classList.contains('active') && !bagDropdown.contains(e.target) && e.target !== bagBtn) {
      closeBag();
    }
  });

  // Escape key closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearch();
      closeBag();
    }
  });

  // Prevent closing when clicking inside search input or dropdown container
  searchOverlay.addEventListener('click', (e) => e.stopPropagation());
  bagDropdown.addEventListener('click', (e) => e.stopPropagation());


  // --- Intersection Observer for Scroll Fade-In ---
  const animateOnScroll = () => {
    const sections = document.querySelectorAll('.fade-in-section');
    
    const options = {
      root: null, // viewport
      threshold: 0.15, // 15% visible
      rootMargin: "0px 0px -50px 0px" // triggers slightly before elements enter screen
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once visible, stop observing to keep animation static
          observer.unobserve(entry.target);
        }
      });
    }, options);

    sections.forEach(section => {
      observer.observe(section);
    });
  };

  animateOnScroll();


  // --- Mobile Accordion Footer ---
  const footerTitles = document.querySelectorAll('.directory-title');
  
  footerTitles.forEach(title => {
    title.addEventListener('click', () => {
      // Only execute on mobile sizes
      if (window.innerWidth <= 768) {
        const section = title.parentElement;
        const isActive = section.classList.contains('active');
        
        // Dynamic behavior: Toggle section. Other sections remain unchanged, matching Apple's independent mobile toggle layout.
        section.classList.toggle('active');
      }
    });
  });

  // Re-evaluate on window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      // Remove all active accordion classes if resized to desktop
      document.querySelectorAll('.directory-section').forEach(section => {
        section.classList.remove('active');
      });
    }
  });


  // --- Shopping Bag Micro-Interactions (Store Logic Mock) ---
  let bagItems = [];
  const bagCountBadge = document.querySelector('.bag-count');
  const bagStatusText = document.querySelector('.bag-status');
  const bagDropdownContainer = document.querySelector('.bag-dropdown-container');

  // Track all Buy CTAs
  const buyBtns = document.querySelectorAll('.cta-link.highlight');
  
  buyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault(); // Don't reload
      e.stopPropagation();

      // Find the product name
      let productName = 'Apple Device';
      let productPrice = '$999.00';
      
      const parentHero = btn.closest('.hero-content');
      const parentPromo = btn.closest('.promo-content');

      if (parentHero) {
        const titleEl = parentHero.querySelector('.hero-title');
        productName = titleEl ? titleEl.textContent.trim() : 'Apple Device';
        
        // Set dynamic pricing mock
        if (productName.includes('Pro Max')) {
          productPrice = '$1,199.00';
        } else if (productName.includes('Series 10')) {
          productPrice = '$399.00';
        } else {
          productPrice = '$799.00';
        }
      } else if (parentPromo) {
        const titleEl = parentPromo.querySelector('.promo-title');
        productName = titleEl ? titleEl.textContent.trim() : 'Apple Accessory';
        
        if (productName.includes('MacBook')) {
          productPrice = '$1,099.00';
        } else if (productName.includes('Ultra')) {
          productPrice = '$799.00';
        } else if (productName.includes('AirPods')) {
          productPrice = '$549.00';
        } else if (productName.includes('Vision')) {
          productPrice = '$3,499.00';
        }
      }

      // Add to bag
      addItemToBag(productName, productPrice);
    });
  });

  function addItemToBag(name, price) {
    bagItems.push({ name, price });
    
    // Update Badge
    bagCountBadge.textContent = bagItems.length;
    
    // Animate Badge (scale up and down bounce)
    bagCountBadge.style.transform = 'scale(1.4)';
    setTimeout(() => {
      bagCountBadge.style.transform = 'scale(1)';
    }, 200);

    // Update Dropdown UI
    updateBagDropdownUI();

    // Auto open bag dropdown briefly to show added feedback
    openBag();
    setTimeout(() => {
      closeBag();
    }, 2200);
  }

  function updateBagDropdownUI() {
    if (bagItems.length === 0) {
      bagStatusText.style.display = 'block';
      bagStatusText.textContent = 'Your Bag is empty.';
      
      // Remove any list if it exists
      const listEl = bagDropdownContainer.querySelector('.bag-items-list');
      if (listEl) listEl.remove();
    } else {
      bagStatusText.style.display = 'none';
      
      // Check if list element already exists
      let listEl = bagDropdownContainer.querySelector('.bag-items-list');
      if (!listEl) {
        listEl = document.createElement('div');
        listEl.className = 'bag-items-list';
        // Add style inline to keep style.css clean, or let's inject it
        listEl.style.maxHeight = '200px';
        listEl.style.overflowY = 'auto';
        listEl.style.marginBottom = '20px';
        listEl.style.borderBottom = '1px solid #e2e2e7';
        bagDropdownContainer.insertBefore(listEl, bagDropdownContainer.firstChild);
      }
      
      // Render items
      listEl.innerHTML = '';
      bagItems.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'bag-item-row';
        itemEl.style.display = 'flex';
        itemEl.style.justifyContent = 'space-between';
        itemEl.style.alignItems = 'center';
        itemEl.style.padding = '8px 0';
        itemEl.style.borderBottom = index === bagItems.length - 1 ? 'none' : '1px solid #f5f5f7';
        
        itemEl.innerHTML = `
          <div style="text-align: left;">
            <div style="font-size: 13px; font-weight: 600; color: #1d1d1f;">${item.name}</div>
            <div style="font-size: 12px; color: #86868b;">${item.price}</div>
          </div>
          <button class="remove-bag-item" data-index="${index}" style="background: none; border: none; color: #0066cc; font-size: 12px; cursor: pointer;">Remove</button>
        `;
        
        listEl.appendChild(itemEl);
      });

      // Bind remove buttons
      const removeBtns = listEl.querySelectorAll('.remove-bag-item');
      removeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.getAttribute('data-index'));
          bagItems.splice(idx, 1);
          bagCountBadge.textContent = bagItems.length;
          updateBagDropdownUI();
        });
      });
    }
  }

  // --- Apple TV+ Carousel Logic ---
  const tvSlides = document.querySelectorAll('.tv-slide');
  const tvDots = document.querySelectorAll('.tv-dot');
  let currentTvSlide = 0;
  let tvInterval;

  function showTvSlide(index) {
    if (tvSlides.length === 0) return;
    tvSlides[currentTvSlide].classList.remove('active');
    tvDots[currentTvSlide].classList.remove('active');

    currentTvSlide = (index + tvSlides.length) % tvSlides.length;

    tvSlides[currentTvSlide].classList.add('active');
    tvDots[currentTvSlide].classList.add('active');
  }

  function startTvTimer() {
    if (tvSlides.length === 0) return;
    clearInterval(tvInterval);
    tvInterval = setInterval(() => {
      showTvSlide(currentTvSlide + 1);
    }, 4000);
  }

  tvDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-index'));
      showTvSlide(idx);
      startTvTimer();
    });
  });

  startTvTimer();

});
