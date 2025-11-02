function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}

  document.getElementById("button").addEventListener("click",()=>{
    alert("Redirecting to Order");
  });
   function copyAddress() {
      const address = document.getElementById("addressText").innerText;
      navigator.clipboard.writeText(address).then(() => {
        const msg = document.getElementById("copyMsg");
        msg.style.display = 'block';
        setTimeout(() => {
          msg.style.display = 'none';
        }, 2000);
      });
    }

 

        
    // Contact Form Submission with Popup
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name && validateEmail(email) && message) {
    // Show popup
    document.getElementById("popupMessage").style.display = "flex";
    // Reset form
    document.getElementById("contactForm").reset();
  } else {
    alert("Please Enter all fields correctly.");
  }
});

// Close popup on click
document.getElementById("closePopup").addEventListener("click", function () {
  document.getElementById("popupMessage").style.display = "none";
});

// Close popup when clicking outside the box
window.addEventListener("click", function (e) {
  let popup = document.getElementById("popupMessage");
  if (e.target === popup) {
    popup.style.display = "none";
  }
});

// Email validation function
function validateEmail(email) {
  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}
