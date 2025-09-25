 // Add click listener to all area items
  const areaItems = document.querySelectorAll('.area-item');
  const modal = document.getElementById('areaModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalInfo = document.getElementById('modalInfo');

  areaItems.forEach(item => {
    item.addEventListener('click', () => {
      const area = item.textContent;
      modalTitle.textContent = area;
      modalInfo.textContent = `We provide complete electrical services in ${area}. Contact us at +91 1234567890 for assistance.`;
      modal.style.display = 'flex';
    });
  });

  function closeModal() {
    modal.style.display = 'none';
  }

  // Close when clicking outside the modal content
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });