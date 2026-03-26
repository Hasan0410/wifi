const img = document.querySelector('.qr-frame img');
const ssidInput = document.querySelector('.ssid');
const passwordInput = document.querySelector('.password');
const printBtn = document.querySelector('.print-btn');
const toggleBtn = document.querySelector('.toggle-password');
const eyeIcon = document.querySelector('.eye-icon');

let debounceTimer;

function updateQR() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    const ssid = ssidInput.value || 'Network';
    const password = passwordInput.value || '';
    const wifi = `WIFI:T:WPA;S:${ssid};P:${password};;`;
    
    // Add a slight fade effect or just update
    img.style.opacity = '0.5';
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(wifi)}`;
    img.onload = () => {
      img.style.opacity = '1';
    };
  }, 300);
}

ssidInput.addEventListener('input', updateQR);
passwordInput.addEventListener('input', updateQR);

toggleBtn.addEventListener('click', () => {
  const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordInput.setAttribute('type', type);
  
  // Update icon (simple swap or color change)
  toggleBtn.style.color = type === 'text' ? 'var(--primary)' : 'var(--text-muted)';
});

printBtn.addEventListener('click', () => {
  window.print();
});