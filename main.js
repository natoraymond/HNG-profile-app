document.addEventListener('DOMContentLoaded', () => {
    const timeEl = document.querySelector('[data-testid="test-user-time"]');
    const idBoxSpan = document.querySelector('[data-testid="user-id"] span');
    const avatarImg = document.querySelector('[data-testid="test-user-avatar"]');
    const avatarUrlInput = document.getElementById('avatar-url');
    const avatarFileInput = document.getElementById('avatar-file');
    const resetBtn = document.getElementById('reset-avatar');
  
    // Default avatar backup
    const DEFAULT_AVATAR = avatarImg.src;
  
    // Function: display current time in milliseconds
    function renderTime() {
      const now = String(Date.now());
      // timeEl.textContent = now;
      idBoxSpan.textContent = now; // ✅ Update the ID box too
    }
  
    // Initial render
    renderTime();
  
    // Update every second
    const timeInterval = setInterval(renderTime, 1000);
  
    // Avatar URL input
    avatarUrlInput.addEventListener('change', (e) => {
      const url = (e.target.value || '').trim();
      if (!url) return;
      avatarImg.src = url;
      avatarImg.alt = 'User avatar';
    });
  
    // Avatar file input
    avatarFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const objectUrl = URL.createObjectURL(file);
      avatarImg.src = objectUrl;
      avatarImg.alt = file.name || 'User uploaded avatar';
    });
  
    // Reset button
    resetBtn.addEventListener('click', () => {
      avatarImg.src = DEFAULT_AVATAR;
      avatarImg.alt = 'User avatar';
      avatarUrlInput.value = '';
      avatarFileInput.value = '';
    });
  
    // Clear interval on page unload
    window.addEventListener('beforeunload', () => {
      clearInterval(timeInterval);
    });
  });


  // New one

  // Simple form validation
  document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    let isValid = true;

    // Name validation
    if (!name.value.trim()) {
      nameError.textContent = 'Full name is required';
      isValid = false;
    } else {
      nameError.textContent = '';
    }

    // Email validation
    if (!email.value.trim()) {
      emailError.textContent = 'Email is required';
      isValid = false;
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
      emailError.textContent = 'Invalid email address';
      isValid = false;
    } else {
      emailError.textContent = '';
    }

    // Message validation
    if (!message.value.trim()) {
      messageError.textContent = 'Message is required';
      isValid = false;
    } else {
      messageError.textContent = '';
    }

    if (isValid) {
      alert('Message sent successfully!');
      this.reset();
    }
  });