/* a program to show/hide password string when the eye icon is clicked */

// DOM for the eye icon
const eyeIcon = document.querySelector(".eyeIcon");

// DOM for the password input field
const password = document.querySelector(".password");

// make password string hidden/unhidden
function passwordVisibility() {
  // get the current state of the password (visible or hidden)
  const currentAttribute = password.getAttribute("type");
  if (currentAttribute === "password") {
    // show password and open the eye icon
    password.setAttribute("type", "text");
    eyeIcon.setAttribute("src", "./images/eye-open.png");
  } else {
    // hide password and close the eye icon
    password.setAttribute("type", "password");
    eyeIcon.setAttribute("src", "./images/eye-close.png");
  }
}

eyeIcon.addEventListener("click", passwordVisibility);