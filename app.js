// Download button notification handler
document.querySelectorAll('.download-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const appName = btn.getAttribute('data-app') || 'APK';
    const href = btn.getAttribute('href');
    
    // If it's a placeholder link
    if (href === '#' || href === '') {
      e.preventDefault();
      showToast(`To enable direct download, link this button to your .apk file in index.html!`);
    } else {
      showToast(`Starting download: ${appName}...`);
    }
  });
});

// Toast notification helper
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove('hidden');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3500);
}
