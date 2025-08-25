// subscribe button logic
let subInput = document.querySelector(".newsletter input");
let subscribe = document.querySelector(".newsletter button");
let newsletter_form = document.querySelector("#newsletter_form");

subscribe.addEventListener("click", function () {
  const email = subInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    Swal.fire({
      icon: 'warning',
      title: 'Oops!',
      text: 'Please enter your email!',
      confirmButtonColor: '#000'
    });
  } else if (!emailRegex.test(email)) {
    Swal.fire({
      icon: 'error',
      title: 'Invalid Email',
      text: 'Email pattern is not correct!',
      confirmButtonColor: '#000'
    });
  } else {
    Swal.fire({
      icon: 'success',
      title: 'Subscribed!',
      text: "Thanks for subscribing! You'll now receive our latest updates about products & promotions.",
      confirmButtonColor: '#000'
    });
    newsletter_form.reset();
  }
});

// contact submit alert 
  const form = document.getElementById("contact-form");
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (name.value.trim() === "" || email.value.trim() === "" || message.value.trim() === "" || subject.value.trim() === "") {
      Swal.fire({
        icon: 'warning',
        title: 'All fields are required!',
        text: 'Please fill in your name, email, subject and message.',
        confirmButtonColor: '#000'
      });
    } else {
      Swal.fire({
        icon: 'success',
        title: 'Message Sent!',
        text: 'Thanks for contacting us. We will reply shortly.',
        confirmButtonColor: '#000'
      });
      form.reset();
    }
  });
