// Function to toggle the navigation menu (for mobile view)
function mobileMenu() {
  var x = document.getElementById("nav");
  if (x.style.display === "block") {
    x.style.display = "none";
  } else {
    x.style.display = "block";
  }
}

// Contact Form Validation and Submission
// const contactForm = document.querySelector('#contact-form');

// contactForm.addEventListener('submit', (e) => {
//     e.preventDefault();
//     const name = document.querySelector('#name').value;
//     const email = document.querySelector('#email').value;
//     const message = document.querySelector('#message').value;

//     if (name === '' || email === '' || message === '') {
//         alert('Please fill in all fields');
//     } else {
//         alert('Message sent successfully!');
//         contactForm.reset();
//     }
// });


// JavaScript function to toggle the content visibility
function toggleContent() {
    const moreContent = document.querySelector('.more-content');
    const readMoreLink = document.querySelector('.read-more-link');

    // Check if the content is currently hidden or visible
    if (moreContent.style.display === 'none' || moreContent.style.display === '') {
        moreContent.style.display = 'block';  // Show the content
        readMoreLink.innerHTML = 'Read Less'; // Change link text to "Read Less"
    } else {
        moreContent.style.display = 'none';  // Hide the content
        readMoreLink.innerHTML = 'Read More'; // Change link text back to "Read More"
    }
}
