(function () {
    // Utility
    function markSold(btn) {
      if (!btn) return;
      btn.disabled = true;
      btn.textContent = "SOLD";
      btn.classList.add("sold");
    }
  
    document.addEventListener("DOMContentLoaded", () => {
      //  RIPRISTINO STATO SOLD (SESSIONE CORRENTE) 
      document.querySelectorAll(".buy-btn[data-id]").forEach((btn) => {
        const id = btn.dataset.id;
        if (sessionStorage.getItem(`sold:${id}`) === "true") {
          markSold(btn);
        }
      });
  
      //  GESTIONE ACQUISTO 
      document.querySelectorAll(".buy-btn[data-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
          const id = btn.dataset.id;
  
          if (!isLoggedIn) {
            // salvo pagina di ritorno e auto selezionata
            sessionStorage.setItem("returnTo", window.location.href);
            sessionStorage.setItem("pendingCarId", id);
            alert("⚠️ Please login first!");
            window.location.href = "login.html";
            return;
          }
  
          if (!confirm("Proceed with fake payment?")) return;
  
          sessionStorage.setItem(`sold:${id}`, "true");
          markSold(btn);
        });
      });
  
      //  LOGIN 
      const loginBtn = document.getElementById("loginBtn");
      if (loginBtn) {
        loginBtn.addEventListener("click", (e) => {
          e.preventDefault();
          const email = document.getElementById("email")?.value.trim();
          const password = document.getElementById("password")?.value.trim();
  
          // credenziali demo
          if (email === "test@example.com" && password === "1234") {
            sessionStorage.setItem("isLoggedIn", "true");
            alert("✅ Login successful!");
            const returnTo = sessionStorage.getItem("returnTo");
            sessionStorage.removeItem("returnTo");
            window.location.href = returnTo || "index.html";
          } else {
            alert("❌ Wrong credentials!");
          }
        });
      }
  
      // FORM CONTATTI 
      const contactForm = document.getElementById("contactForm");
      if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
          e.preventDefault();
          alert("Thank you! Your message has been sent.");
          contactForm.reset();
        });
      }
    });
  })();
  
  