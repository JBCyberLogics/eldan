(function() {
  'use strict';

  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = form.querySelector('.ui-submit-btn');
  
  // Create Message Containers if they don't exist
  let statusMsg = document.getElementById('form-status');
  if (!statusMsg) {
    statusMsg = document.createElement('div');
    statusMsg.id = 'form-status';
    statusMsg.style.cssText = 'display:none; padding:12px; margin-top:20px; border-radius:8px; font-size:14px; align-items:center; gap:10px;';
    form.querySelector('.ui-form-body').appendChild(statusMsg);
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!validateForm()) return;
    
    // Security: Input Sanitization
    const sanitize = (str) => str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m])).trim();

    const formData = new FormData(form);
    const data = {
      name: sanitize(form.querySelector('#name').value),
      email: sanitize(form.querySelector('#email-address').value),
      message: sanitize(form.querySelector('#message').value),
      _subject: `New Inquiry from ${sanitize(form.querySelector('#name').value)}`,
      _replyto: sanitize(form.querySelector('#email-address').value)
    };

    // Show loading state
    submitBtn.disabled = true;
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:8px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-opacity="0.25"/><path d="M21 12a9 9 0 00-9-9"/></svg>Sending...</span>';

    // Formspree Submission
    fetch('https://formspree.io/f/info@eldancompanyltd.com', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      }
    }).then(response => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      
      if (response.ok) {
        showStatus('Success! Your message has been sent. We will get back to you shortly.', 'success');
        form.reset();
      } else {
        throw new Error('Submission failed');
      }
    }).catch(error => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      showStatus('Oops! There was a problem sending your message. Please try again or email us directly.', 'error');
      
      // Fallback to mailto on extreme failure
      setTimeout(() => {
        const subject = encodeURIComponent(`Inquiry from ${data.name}`);
        const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`);
        window.location.href = `mailto:info@eldancompanyltd.com?subject=${subject}&body=${body}`;
      }, 2000);
    });
  });

  function showStatus(msg, type) {
    statusMsg.style.display = 'flex';
    statusMsg.textContent = msg;
    if (type === 'success') {
      statusMsg.style.backgroundColor = '#ecfdf5';
      statusMsg.style.color = '#065f46';
      statusMsg.style.border = '1px solid #10b981';
    } else {
      statusMsg.style.backgroundColor = '#fef2f2';
      statusMsg.style.color = '#991b1b';
      statusMsg.style.border = '1px solid #ef4444';
    }
    setTimeout(() => { statusMsg.style.display = 'none'; }, 8000);
  }

  function validateForm() {
    let valid = true;
    clearErrors();

    const required = [
      { id: 'name', msg: 'Full name is required.' },
      { id: 'email-address', msg: 'A valid email address is required.', type: 'email' },
      { id: 'message', msg: 'Please enter your message.' }
    ];

    required.forEach(field => {
      const el = form.querySelector(`#${field.id}`);
      if (!el) return;
      const val = el.value.trim();
      if (!val) {
        showError(el, field.msg);
        valid = false;
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        showError(el, field.msg);
        valid = false;
      }
    });

    return valid;
  }

  function showError(el, msg) {
    el.style.borderColor = '#ef4444';
    const err = document.createElement('div');
    err.className = 'form-error';
    err.style.cssText = 'color:#ef4444;font-size:12px;margin-top:4px;';
    err.textContent = msg;
    el.parentElement.appendChild(err);
  }

  function clearErrors() {
    form.querySelectorAll('.form-error').forEach(e => e.remove());
    form.querySelectorAll('.ui-input, .ui-textarea').forEach(el => el.style.borderColor = '');
  }

  // Spin keyframe
  if (!document.getElementById('spin-style')) {
    const style = document.createElement('style');
    style.id = 'spin-style';
    style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(style);
  }

})();
