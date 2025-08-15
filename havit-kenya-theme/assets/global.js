class MobileMenu {
  constructor() {
    this.toggle = document.querySelector('.mobile-menu-toggle');
    this.nav = document.querySelector('.header__nav');
    this.isOpen = false;
    
    if (this.toggle && this.nav) {
      this.init();
    }
  }
  
  init() {
    this.toggle.addEventListener('click', () => this.toggleMenu());
    
    document.addEventListener('click', (e) => {
      if (this.isOpen && !this.toggle.contains(e.target) && !this.nav.contains(e.target)) {
        this.closeMenu();
      }
    });
  }
  
  toggleMenu() {
    this.isOpen = !this.isOpen;
    
    if (this.isOpen) {
      this.openMenu();
    } else {
      this.closeMenu();
    }
  }
  
  openMenu() {
    this.nav.classList.add('mobile-nav-open');
    this.toggle.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  closeMenu() {
    this.nav.classList.remove('mobile-nav-open');
    this.toggle.classList.remove('active');
    document.body.style.overflow = '';
    this.isOpen = false;
  }
}

class ProductTabs {
  constructor() {
    this.tabs = document.querySelectorAll('.products__tab');
    this.products = document.querySelectorAll('.product-card');
    
    if (this.tabs.length > 0) {
      this.init();
    }
  }
  
  init() {
    this.tabs.forEach(tab => {
      tab.addEventListener('click', () => this.switchTab(tab));
    });
  }
  
  switchTab(activeTab) {
    this.tabs.forEach(tab => tab.classList.remove('active'));
    activeTab.classList.add('active');
    
    const category = activeTab.dataset.category;
    
    this.products.forEach(product => {
      if (category === 'all' || product.dataset.category === category) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  }
}

class StickyHeader {
  constructor() {
    this.header = document.getElementById('header');
    this.lastScrollTop = 0;
    this.scrollThreshold = 100;
    
    if (this.header) {
      this.init();
    }
  }
  
  init() {
    let ticking = false;
    
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          this.handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    });
  }
  
  handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > this.scrollThreshold) {
      this.header.classList.add('header--scrolled');
      
      if (scrollTop > this.lastScrollTop) {
        this.header.classList.add('header--hidden');
      } else {
        this.header.classList.remove('header--hidden');
      }
    } else {
      this.header.classList.remove('header--scrolled');
      this.header.classList.remove('header--hidden');
    }
    
    this.lastScrollTop = scrollTop;
  }
}

class CartManager {
  constructor() {
    this.cartButtons = document.querySelectorAll('.product-card__action');
    this.cartIcon = document.getElementById('cart-icon');
    
    if (this.cartButtons.length > 0) {
      this.init();
    }
  }
  
  init() {
    this.cartButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const productId = button.dataset.productId;
        this.addToCart(productId);
      });
    });
  }
  
  async addToCart(productId) {
    const formData = {
      'items': [{
        'id': productId,
        'quantity': 1
      }]
    };
    
    try {
      const response = await fetch(window.routes.cart_add_url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        const data = await response.json();
        this.updateCartCount();
        this.showNotification('Product added to cart!');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      this.showNotification('Error adding product to cart', 'error');
    }
  }
  
  async updateCartCount() {
    try {
      const response = await fetch('/cart.js');
      const cart = await response.json();
      
      const cartCount = this.cartIcon.querySelector('.cart-count');
      if (cartCount) {
        cartCount.textContent = cart.item_count;
      } else if (cart.item_count > 0) {
        const newCount = document.createElement('span');
        newCount.className = 'cart-count';
        newCount.textContent = cart.item_count;
        this.cartIcon.appendChild(newCount);
      }
    } catch (error) {
      console.error('Error updating cart count:', error);
    }
  }
  
  showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('notification--visible');
    }, 100);
    
    setTimeout(() => {
      notification.classList.remove('notification--visible');
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 3000);
  }
}

class HeroSlider {
  constructor() {
    this.slider = document.querySelector('.hero__slider');
    this.slides = document.querySelectorAll('.hero__slide');
    this.currentSlide = 0;
    this.autoPlayInterval = null;
    
    if (this.slides.length > 1) {
      this.init();
    }
  }
  
  init() {
    this.createIndicators();
    this.createArrows();
    this.startAutoPlay();
    
    this.slider.addEventListener('mouseenter', () => this.stopAutoPlay());
    this.slider.addEventListener('mouseleave', () => this.startAutoPlay());
  }
  
  createIndicators() {
    const indicators = document.createElement('div');
    indicators.className = 'hero__indicators';
    
    this.slides.forEach((_, index) => {
      const indicator = document.createElement('button');
      indicator.className = 'hero__indicator';
      if (index === 0) indicator.classList.add('active');
      indicator.addEventListener('click', () => this.goToSlide(index));
      indicators.appendChild(indicator);
    });
    
    this.slider.appendChild(indicators);
    this.indicators = indicators.querySelectorAll('.hero__indicator');
  }
  
  createArrows() {
    const prevArrow = document.createElement('button');
    prevArrow.className = 'hero__arrow hero__arrow--prev';
    prevArrow.innerHTML = '&#8249;';
    prevArrow.addEventListener('click', () => this.prevSlide());
    
    const nextArrow = document.createElement('button');
    nextArrow.className = 'hero__arrow hero__arrow--next';
    nextArrow.innerHTML = '&#8250;';
    nextArrow.addEventListener('click', () => this.nextSlide());
    
    this.slider.appendChild(prevArrow);
    this.slider.appendChild(nextArrow);
  }
  
  goToSlide(index) {
    this.slides[this.currentSlide].classList.remove('active');
    this.indicators[this.currentSlide].classList.remove('active');
    
    this.currentSlide = index;
    
    this.slides[this.currentSlide].classList.add('active');
    this.indicators[this.currentSlide].classList.add('active');
  }
  
  nextSlide() {
    const nextIndex = (this.currentSlide + 1) % this.slides.length;
    this.goToSlide(nextIndex);
  }
  
  prevSlide() {
    const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.goToSlide(prevIndex);
  }
  
  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
  }
  
  stopAutoPlay() {
    clearInterval(this.autoPlayInterval);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new MobileMenu();
  new ProductTabs();
  new StickyHeader();
  new CartManager();
  new HeroSlider();
});

const style = document.createElement('style');
style.textContent = `
  .mobile-nav-open {
    display: block !important;
    position: fixed;
    top: 60px;
    left: 0;
    right: 0;
    background: white;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    padding: 20px;
    z-index: 999;
  }
  
  .mobile-nav-open .nav__list {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
  .mobile-menu-toggle.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }
  
  .mobile-menu-toggle.active span:nth-child(2) {
    opacity: 0;
  }
  
  .mobile-menu-toggle.active span:nth-child(3) {
    transform: rotate(-45deg) translate(7px, -6px);
  }
  
  .header--scrolled {
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  }
  
  .header--hidden {
    transform: translateY(-100%);
    transition: transform 0.3s ease;
  }
  
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-primary);
    color: white;
    padding: 15px 25px;
    border-radius: 4px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    transform: translateX(400px);
    transition: transform 0.3s ease;
    z-index: 10000;
  }
  
  .notification--visible {
    transform: translateX(0);
  }
  
  .notification--error {
    background: #e74c3c;
  }
  
  .hero__slide {
    display: none;
  }
  
  .hero__slide.active,
  .hero__slide:first-child {
    display: block;
  }
  
  .hero__indicators {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 10px;
    z-index: 2;
  }
  
  .hero__indicator {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .hero__indicator.active {
    background: white;
    width: 30px;
    border-radius: 5px;
  }
  
  .hero__arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(0, 0, 0, 0.5);
    color: white;
    border: none;
    font-size: 3rem;
    padding: 10px 15px;
    cursor: pointer;
    transition: all 0.3s ease;
    z-index: 2;
  }
  
  .hero__arrow:hover {
    background: rgba(0, 0, 0, 0.7);
  }
  
  .hero__arrow--prev {
    left: 20px;
  }
  
  .hero__arrow--next {
    right: 20px;
  }
`;
document.head.appendChild(style);