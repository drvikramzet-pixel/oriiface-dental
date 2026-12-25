(function () {
  'use strict';
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var hasError = false;
      var nameInput = document.getElementById('form-name');
      var phoneInput = document.getElementById('form-phone');
      var serviceInput = document.getElementById('form-service');

      var nameErr = document.getElementById('error-name');
      var phoneErr = document.getElementById('error-phone');
      var serviceErr = document.getElementById('error-service');

      // Reset
      [nameInput, phoneInput, serviceInput].forEach(function(el) { el.classList.remove('is-invalid'); });
      [nameErr, phoneErr, serviceErr].forEach(function(el) { el.classList.remove('is-visible'); el.textContent = ''; });

      var name = nameInput.value.trim();
      var phone = phoneInput.value.trim();
      var service = serviceInput.value;

      if (!name) {
        nameInput.classList.add('is-invalid');
        nameErr.textContent = 'Please enter your name.';
        nameErr.classList.add('is-visible');
        hasError = true;
      }
      
      if (!phone) {
        phoneInput.classList.add('is-invalid');
        phoneErr.textContent = 'Please enter your phone number.';
        phoneErr.classList.add('is-visible');
        hasError = true;
      }

      if (!service) {
        serviceInput.classList.add('is-invalid');
        serviceErr.textContent = 'Please select a service.';
        serviceErr.classList.add('is-visible');
        hasError = true;
      }

      if (hasError) return;

      // Build WhatsApp message
      var timeElem = document.getElementById('form-time');
      var time = timeElem ? timeElem.value.trim() : '';
      var message = 'Hi, I would like to book an appointment at Oriiface Dental Care.\n\n';
      message += 'Name: ' + name + '\n';
      message += 'Phone: ' + phone + '\n';
      message += 'Service: ' + serviceInput.selectedOptions[0].text + '\n';
      if (time) {
        message += 'Preferred Time: ' + time + '\n';
      }

      // The request reaches the clinic only when the patient presses send in WhatsApp, so the page says that.
      var whatsappUrl = 'https://wa.me/919540670276?text=' + encodeURIComponent(message);
      window.open(whatsappUrl, '_blank', 'noopener');

      contactForm.innerHTML = '<div role="status" style="text-align:center;padding:2rem 0"><h3 style="font-family:var(--font-heading);margin-bottom:0.5rem;color:var(--color-primary)">One more step</h3><p style="color:var(--color-text-light);margin-bottom:1.5rem">WhatsApp opens with your details filled in. Press send there, and the clinic will receive your request.</p><a class="btn btn--primary" id="form-whatsapp" target="_blank" rel="noopener">Open WhatsApp</a><p style="color:var(--color-text-light);margin-top:1.5rem">No WhatsApp? Call <a href="tel:+919540670276">095406 70276</a>.</p></div>';
      document.getElementById('form-whatsapp').href = whatsappUrl;
    });
  }
})();
