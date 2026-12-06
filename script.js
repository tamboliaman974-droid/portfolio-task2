// Accessible form feedback for the contact page.
// Native browser validation does the checking; this announces the result
// to screen readers through the role="status" live region.

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (form && status) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      // Move focus to the first invalid field and explain the problem.
      const firstInvalid = form.querySelector(':invalid');
      status.className = 'error';
      status.textContent =
        'The form has errors. Please check the field: ' +
        (firstInvalid.labels[0]?.textContent.replace('*', '').trim() || firstInvalid.name) + '.';
      firstInvalid.focus();
      firstInvalid.reportValidity();
      return;
    }

    // No backend yet: show a confirmation and reset the form.
    status.className = 'success';
    status.textContent = 'Thank you! Your message has been received.';
    form.reset();
  });
}
