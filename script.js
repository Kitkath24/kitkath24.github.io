const form = document.getElementById('contactForm');

form.addEventListener('submit', function(e) {
  e.preventDefault(); 

  document.getElementById('nameError').textContent = '';
  document.getElementById('emailError').textContent = '';
  document.getElementById('messageError').textContent = '';

  let isValid = true;

  const name = document.getElementById('name').value.trim();
  if (name === '') {
    document.getElementById('nameError').textContent = 'Name is required';
    isValid = false;
  }

  const email = document.getElementById('email').value.trim();
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === '') {
    document.getElementById('emailError').textContent = 'Email is required';
    isValid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById('emailError').textContent = 'Enter a valid email';
    isValid = false;
  }

  const message = document.getElementById('message').value.trim();
  if (message === '') {
    document.getElementById('messageError').textContent = 'Message is required';
    isValid = false;
  }

  if (isValid) {
    alert('Form submitted successfully!');
    form.reset(); 
  }
});