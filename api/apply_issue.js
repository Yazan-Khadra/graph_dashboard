document.addEventListener('DOMContentLoaded', () => {
  const ticketForm = document.getElementById('ticketForm');
  const successMessage = document.getElementById('successMessage');
  const submitBtn = document.getElementById('submitBtn');

  ticketForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous errors
    document.querySelectorAll('.error').forEach(span => span.textContent = '');
    successMessage.style.display = 'none';

    // Collect form data
    const name = ticketForm.querySelector('input[type="text"]').value;
    const email = ticketForm.querySelector('input[type="email"]').value;
    const issue = ticketForm.querySelector('select').value.toLowerCase();
    const description = ticketForm.querySelector('textarea').value;

    const data = { name, email, issue, description };

    // Show loading spinner
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Submitting...';

    try {
      const response = await fetch('http://192.168.0.4:8000/api/technical-support/issue', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (response.ok) {
        // Show success message
        successMessage.style.display = 'block';
        ticketForm.reset();
      } else {
        // Show validation errors
        if (result.errors) {
          if (result.errors.name) document.getElementById('nameError').textContent = result.errors.name[0];
          if (result.errors.email) document.getElementById('emailError').textContent = result.errors.email[0];
          if (result.errors.issue) document.getElementById('issueError').textContent = result.errors.issue[0];
          if (result.errors.description) document.getElementById('descriptionError').textContent = result.errors.description[0];
        } else {
          alert('Error: ' + result.message);
        }
      }
    } catch (error) {
      console.error('Error submitting ticket:', error);
      alert('An unexpected error occurred.');
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.textContent = 'Submit';
    }
  });
});