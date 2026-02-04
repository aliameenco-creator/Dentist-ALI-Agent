/**
 * Bright Smile Dental - Main JavaScript
 * Handles animations, navigation, and n8n chat widget integration
 */

(function() {
  'use strict';

  // ============================================
  // DOM Elements
  // ============================================
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const chatTrigger = document.getElementById('chat-trigger');
  const contactForm = document.getElementById('contact-form');

  // ============================================
  // Navbar Scroll Behavior
  // ============================================
  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // Check on load

  // ============================================
  // Mobile Menu Toggle
  // ============================================
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!navbar.contains(e.target)) {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
      }
    });
  }

  // ============================================
  // Scroll Reveal Animations
  // ============================================
  function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;

    reveals.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const revealPoint = 150;

      if (elementTop < windowHeight - revealPoint) {
        element.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);

  // ============================================
  // n8n Chat Widget Integration
  // ============================================
  // Chat widget is initialized via inline script in HTML
  // This section provides fallback functionality

  // Chat Widget Trigger Button (if there's a custom trigger)
  if (chatTrigger) {
    chatTrigger.addEventListener('click', function() {
      // Open the n8n chat widget
      const chatButton = document.querySelector('.n8n-chat-window-toggle');
      if (chatButton) {
        chatButton.click();
      }
    });
  }

  // Fallback chat modal when n8n is not configured
  function showChatFallback() {
    // Create modal
    const modal = document.createElement('div');
    modal.id = 'chat-modal';
    modal.innerHTML = `
      <div class="chat-modal-overlay"></div>
      <div class="chat-modal-content">
        <button class="chat-modal-close">&times;</button>
        <div class="chat-modal-header">
          <h3>Chat with us</h3>
          <p>Our AI assistant is here to help!</p>
        </div>
        <div class="chat-modal-body">
          <div class="chat-messages" id="chat-messages">
            <div class="chat-message bot">
              <p>Welcome to Bright Smile Dental! 👋</p>
            </div>
            <div class="chat-message bot">
              <p>I can help you book an appointment. Could you please share your:</p>
              <ul>
                <li>Name</li>
                <li>Phone number</li>
                <li>Email</li>
                <li>Preferred appointment time</li>
              </ul>
            </div>
          </div>
          <form class="chat-input-form" id="chat-input-form">
            <input type="text" id="chat-input" placeholder="Type your message..." autocomplete="off">
            <button type="submit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>
    `;

    // Add modal styles
    const styles = document.createElement('style');
    styles.textContent = `
      #chat-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .chat-modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(4px);
      }
      .chat-modal-content {
        position: relative;
        width: 100%;
        max-width: 420px;
        max-height: 600px;
        background: #fff;
        border-radius: 24px;
        overflow: hidden;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.2);
        display: flex;
        flex-direction: column;
        animation: modalSlideIn 0.3s ease-out;
      }
      @keyframes modalSlideIn {
        from {
          opacity: 0;
          transform: translateY(20px) scale(0.95);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
      .chat-modal-close {
        position: absolute;
        top: 16px;
        right: 16px;
        width: 32px;
        height: 32px;
        border: none;
        background: rgba(255, 255, 255, 0.2);
        color: #fff;
        font-size: 24px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.2s;
        z-index: 1;
      }
      .chat-modal-close:hover {
        background: rgba(255, 255, 255, 0.3);
      }
      .chat-modal-header {
        background: linear-gradient(135deg, #1A3C34, #2A5C4A);
        color: #fff;
        padding: 32px 24px;
        text-align: center;
      }
      .chat-modal-header h3 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 1.5rem;
        font-weight: 500;
        margin: 0 0 8px;
        color: #fff;
      }
      .chat-modal-header p {
        margin: 0;
        opacity: 0.9;
        font-size: 0.9rem;
      }
      .chat-modal-body {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .chat-messages {
        flex: 1;
        padding: 20px;
        overflow-y: auto;
        background: #F8FAFC;
      }
      .chat-message {
        margin-bottom: 16px;
        animation: messageSlideIn 0.3s ease-out;
      }
      @keyframes messageSlideIn {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .chat-message.bot p,
      .chat-message.bot ul {
        background: #fff;
        padding: 12px 16px;
        border-radius: 16px 16px 16px 4px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        margin: 0 0 8px;
        max-width: 85%;
        font-size: 0.95rem;
        line-height: 1.5;
        color: #2D2D2D;
      }
      .chat-message.bot ul {
        margin-left: 0;
        padding-left: 28px;
      }
      .chat-message.user p {
        background: #1A3C34;
        color: #fff;
        padding: 12px 16px;
        border-radius: 16px 16px 4px 16px;
        margin: 0;
        max-width: 85%;
        margin-left: auto;
        font-size: 0.95rem;
      }
      .chat-input-form {
        display: flex;
        gap: 8px;
        padding: 16px;
        background: #fff;
        border-top: 1px solid #E5E7EB;
      }
      .chat-input-form input {
        flex: 1;
        padding: 12px 16px;
        border: 2px solid #E5E7EB;
        border-radius: 24px;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.95rem;
        outline: none;
        transition: border-color 0.2s;
      }
      .chat-input-form input:focus {
        border-color: #1A3C34;
      }
      .chat-input-form button {
        width: 48px;
        height: 48px;
        background: #C9A962;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.2s, transform 0.2s;
      }
      .chat-input-form button:hover {
        background: #B8944A;
        transform: scale(1.05);
      }
      .chat-input-form button svg {
        width: 20px;
        height: 20px;
        stroke: #1A3C34;
      }
    `;
    document.head.appendChild(styles);
    document.body.appendChild(modal);

    // Close modal functionality
    const closeBtn = modal.querySelector('.chat-modal-close');
    const overlay = modal.querySelector('.chat-modal-overlay');

    function closeModal() {
      modal.style.animation = 'modalSlideOut 0.2s ease-in forwards';
      setTimeout(() => {
        modal.remove();
        styles.remove();
      }, 200);
    }

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);

    // Handle chat form submission
    const chatForm = modal.querySelector('#chat-input-form');
    const chatInput = modal.querySelector('#chat-input');
    const chatMessages = modal.querySelector('#chat-messages');

    chatForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const message = chatInput.value.trim();
      if (!message) return;

      // Add user message
      const userMsg = document.createElement('div');
      userMsg.className = 'chat-message user';
      userMsg.innerHTML = `<p>${escapeHtml(message)}</p>`;
      chatMessages.appendChild(userMsg);

      // Clear input
      chatInput.value = '';

      // Scroll to bottom
      chatMessages.scrollTop = chatMessages.scrollHeight;

      // Simulate bot response (in production, this would call the n8n webhook)
      setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-message bot';
        botMsg.innerHTML = `<p>Thank you for your message! Our team will get back to you shortly. In the meantime, feel free to call us at <strong>(555) 123-4567</strong> for immediate assistance.</p>`;
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1000);
    });

    // Focus input
    chatInput.focus();
  }

  // Helper function to escape HTML
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ============================================
  // Contact Form Handling
  // ============================================
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());

      // Basic validation
      if (!data.firstName || !data.lastName || !data.email || !data.phone) {
        alert('Please fill in all required fields.');
        return;
      }

      // In production, you would send this to your backend or n8n webhook
      console.log('Form submitted:', data);

      // Show success message
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Message Sent!';
      submitBtn.style.background = '#10B981';

      // Reset form
      contactForm.reset();

      // Reset button after 3 seconds
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
      }, 3000);
    });
  }

  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ============================================
  // Initialize
  // ============================================
  document.addEventListener('DOMContentLoaded', function() {
    // Trigger initial reveal check
    revealOnScroll();
  });

})();
