const typing = document.getElementById("typing");
const roles = ["Frontend Developer", "UI Designer", "Coder"];
let i = 0, j = 0, currentRole = "", isDeleting = false;

function typeEffect() {
  if (i < roles.length) {
    if (!isDeleting && j <= roles[i].length) {
      currentRole = roles[i].substring(0, j++);
    } else if (isDeleting && j >= 0) {
      currentRole = roles[i].substring(0, j--);
    }
  typing.textContent = currentRole;

    if (j === roles[i].length + 1) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    } else if (j === 0 && isDeleting) {
      isDeleting = false;
      i++;
      if (i === roles.length) i = 0;
    }
  }

  setTimeout(typeEffect, isDeleting ? 80 : 120);
}
typeEffect();
const filterBtns = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    projectItems.forEach(item => {
      if (filter === "all" || item.classList.contains(filter)) {
        item.style.display = "block";
        item.classList.add("animate__animated", "animate__fadeIn");
      } else {
        item.style.display = "none";
      }
    });
  });
});
function showEdu(id) {
    document.querySelectorAll('.edu-details').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.edu-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    event.currentTarget.classList.add('active');
  }
  function addCertificate() {
    const title = prompt("Enter Certificate Title:");
    const issuer = prompt("Enter Issued By:");
    const imageLink = prompt("Enter Certificate Image Link:");
  
    if (!title || !issuer || !imageLink) {
      alert("All fields are required!");
      return;
    }
  
    const container = document.getElementById("certificate-container");
  
    const col = document.createElement("div");
    col.className = "col-md-4";
  
    col.innerHTML = `
      <div class="certificate-card shadow-lg">
        <img src="${imageLink}" alt="Certificate" class="certificate-img">
        <div class="certificate-info">
          <h5>${title}</h5>
          <p>Issued by: ${issuer}</p>
          <a href="${imageLink}" target="_blank" class="view-btn">View</a>
        </div>
      </div>
    `;
  
    container.appendChild(col);
  }
  
const skillBtns = document.querySelectorAll(".skill-btn");

const skillName =
  document.getElementById("skillName");

const skillBar =
  document.getElementById("skillBar");

skillBtns.forEach(btn => {

  btn.addEventListener("click", () => {
    skillBtns.forEach(b =>
      b.classList.remove("active")
    );

    btn.classList.add("active");

    const skill =
      btn.getAttribute("data-skill");

    const percent =
      btn.getAttribute("data-percent");

    skillName.innerText =
      `${skill} Proficiency`;

    skillBar.style.width =
      percent + "%";

    skillBar.innerText =
      percent + "%";

  });

});

function deleteCertificate(index, element) {
  let certificates =
    JSON.parse(localStorage.getItem("certificates")) || [];

  certificates.splice(index, 1);

  localStorage.setItem(
    "certificates",
    JSON.stringify(certificates)
  );

  element.closest(".col-md-4").remove();

  refreshCertificates();
}

emailjs.init("uh2LKJIjDruLnAl4P");

emailjs.sendForm(
  "service_7n6sjvu",
  "template_nek039c",
  this
)


// ==========================
// EMAILJS
// ==========================

// Initialize EmailJS
emailjs.init("uh2LKJIjDruLnAl4P");

// Contact Form
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    console.log("Is valid form:", contactForm instanceof HTMLFormElement);

    emailjs.sendForm(
        "service_7n6sjvu",
        "template_nek039c",
        contactForm
    )
    .then((response) => {

        console.log("SUCCESS:", response);

        alert("Message Sent Successfully!");

        contactForm.reset();

    })
    .catch((error) => {

        console.log("EMAILJS ERROR:", error);

        alert("Failed to send message!");

    });

});
