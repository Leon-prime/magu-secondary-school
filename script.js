// Contact form demonstration. No messages are sent to a server.
document.getElementById('contactForm').addEventListener('submit', function (event) {
  event.preventDefault();
  document.getElementById('status').textContent = 'This is a demonstration form; no message was sent.';
});
