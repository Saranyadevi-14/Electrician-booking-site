const form = document.getElementById('contactForm');
    const popup = document.getElementById('popup');

    form.addEventListener('submit', function(e) {
      e.preventDefault(); // stop page refresh
      popup.classList.add('active');
    });

    function closePopup() {
      popup.classList.remove('active');
    }