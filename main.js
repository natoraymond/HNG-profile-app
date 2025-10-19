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