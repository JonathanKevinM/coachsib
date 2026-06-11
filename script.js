(function() {
  const form = document.getElementById('inquiryForm');
  const messageDiv = document.getElementById('formMessage');
  const whatsappInput = document.getElementById('whatsapp');
  const whatsappError = document.getElementById('whatsappError');

  // WhatsApp number validation function
  function validateWhatsApp(number) {
    // Remove spaces, dashes, parentheses, dots
    let clean = number.replace(/[\s\-\(\)\.]/g, '');
    
    // Must start with +
    if (!clean.startsWith('+')) {
      return { valid: false, message: '❌ Start with country code: + (e.g., +973 for Bahrain)' };
    }
    
    // Check if only digits and plus sign
    const regex = /^\+\d{6,15}$/;
    if (!regex.test(clean)) {
      return { valid: false, message: '❌ Use only numbers after + (6-15 digits)' };
    }
    
    // Check minimum length
    if (clean.length < 8) {
      return { valid: false, message: '❌ Number too short. Include full number with country code' };
    }
    
    return { valid: true, cleanNumber: clean };
  }

  // Real-time WhatsApp validation as user types
  if (whatsappInput) {
    whatsappInput.addEventListener('input', function() {
      const result = validateWhatsApp(this.value);
      if (!result.valid && this.value.length > 3) {
        whatsappError.textContent = result.message;
        whatsappError.classList.add('show');
        this.style.borderColor = '#c0392b';
      } else {
        whatsappError.classList.remove('show');
        this.style.borderColor = '#d5e2eb';
      }
    });
  }

  // Form submission handler
  form.addEventListener('submit', function(e) {
    // Clear previous message
    messageDiv.innerHTML = '';

    // Get field values
    const name = document.getElementById('name').value.trim();
    const nationality = document.getElementById('nationality').value.trim();
    const age = document.getElementById('age').value.trim();
    const weight = document.getElementById('weight').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const goalsChecked = document.querySelectorAll('input[name="goal"]:checked');
    const terms = document.getElementById('terms').checked;

    // Validation array
    const errors = [];

    // Required fields
    if (!name) errors.push('• Name is required');
    if (!nationality) errors.push('• Nationality is required');
    if (!age) errors.push('• Age is required');
    if (!weight) errors.push('• Body Weight is required');
    if (!whatsapp) errors.push('• WhatsApp Number is required');

    // Age validation
    const ageNum = parseInt(age, 10);
    if (age && (isNaN(ageNum) || ageNum <= 0 || ageNum > 120)) {
      errors.push('• Enter a valid age between 1 and 120');
    }

    // WhatsApp validation
    if (whatsapp) {
      const result = validateWhatsApp(whatsapp);
      if (!result.valid) {
        errors.push(`• WhatsApp: ${result.message}`);
      }
    }

    // Goals validation
    if (goalsChecked.length === 0) {
      errors.push('• Please select at least one fitness goal');
    }

    // Terms validation
    if (!terms) {
      errors.push('• You must agree to the terms and conditions');
    }

    // Show errors if any
    if (errors.length > 0) {
      e.preventDefault();
      messageDiv.innerHTML = `<span class="error"><i class="fa-solid fa-circle-exclamation"></i> Please fix the following:<br>${errors.join('<br>')}</span>`;
      return;
    }

    // Clean WhatsApp number before submission (remove spaces)
    const cleanedWhatsapp = whatsapp.replace(/[\s\-\(\)\.]/g, '');
    document.getElementById('whatsapp').value = cleanedWhatsapp;

    // Show success message
    messageDiv.innerHTML = '<span class="success"><i class="fa-regular fa-circle-check"></i> Thank you! Your request has been sent. Coach Wolf will contact you via WhatsApp within 24 hours.</span>';
    
    // Form will now submit to Formspree (no preventDefault)
  });
})();