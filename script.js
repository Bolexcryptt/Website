// Intersection Observer for section animations
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));

// Button hover bounce effect
document.querySelectorAll(".btn-x, .btn-telegram, .cta").forEach(button => {
  button.addEventListener("mouseover", () => {
    button.style.transform = "scale(1.1)";
    button.style.transition = "transform 0.3s ease";
  });
  button.addEventListener("mouseout", () => {
    button.style.transform = "scale(1)";
  });
});

// Copy Contract Address to clipboard
const copyBtn = document.getElementById("copy-ca");
const caText = document.getElementById("ca-text");

if (copyBtn && caText) {
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(caText.textContent).then(() => {
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    }).catch(err => {
      console.error("Failed to copy CA:", err);
    });
  });
}

// Glow effect for Contract Address box
const contractBox = document.querySelector(".contract");
if (contractBox) {
  setInterval(() => {
    contractBox.style.boxShadow = "0 0 20px #FF0000";
    setTimeout(() => {
      contractBox.style.boxShadow = "none";
    }, 1000);
  }, 2000);
}