const menuToggle = document.querySelector('.menu-toggle');
const naveLinks = document.querySelector('.nav-links');
const form = document.getElementById('form');
const message = document.getElementById('form-message');

menuToggle.addEventListener('click', () => {
  const isOpen = naveLinks.classList.toggle('active');

  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.textContent = isOpen ? 'X' : '☰';
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: {
        Accept: 'application/json',
      },
    });

    if (response.ok) {
      form.reset();
      message.textContent = 'Request submitted successfully';
    } else {
      message.textContent = 'Unable to submit your response.';
    }
  } catch (error) {
    message.textContent = 'Something went wrong. Please try again.';
  }
});
