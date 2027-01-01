"use strict"// =====================================
    // COUNTDOWN
    // =====================================

const form = document.getElementById("comment-form");
const sendBtn = document.getElementById("send-btn");

    let celebrationStarted = false;

    // =====================================
    // WISH GENERATOR
    // =====================================

    const wishes = [
  {
    type: "A Friendly Warning 😂",
    message: "Happy New Year! May your bank account grow faster than your WhatsApp status views. We are tired of being financially humble!"
  },
  {
    type: "Financial Advice 💸",
    message: "May 2027 bring you money, because honestly, being broke is becoming a personality trait!"
  },
  {
    type: "New Year, Same You 🤣",
    message: "New year, new beginnings! But let's be honest, some of you are still going to be making the same mistakes with upgraded confidence."
  },
  {
    type: "Financial Breakthrough 🤑",
    message: "May your money stop disappearing like it has somewhere important to be. Let your account experience some stability!"
  },
  {
    type: "Official Announcement 📢",
    message: "Congratulations! You have successfully survived another year of pretending to understand what's going on. Keep it up!"
  },
  {
    type: "No More Excuses 😂",
    message: "This year, please achieve at least one goal. Even your unfinished plans are tired of hearing motivational speeches!"
  },
  {
    type: "A Word to the Wise 🧠",
    message: "May you become wiser this year. Because repeating the same mistake and calling it experience is not personal growth!"
  },
  {
    type: "Social Media Expert 📸",
    message: "May your pictures get likes, your videos get views and your real life be just as exciting as your online life!"
  },
   {
    type: "Financial Crisis Department 💸",
    message: "May 2027 be the year your money starts respecting you. Because right now, it enters your account just to say goodbye!"
  },
  {
    type: "New Year Resolution 🤣",
    message: "May your New Year resolutions survive longer than your phone battery at 5%!"
  },
  {
    type: "Eating Department 🍗",
    message: "May you eat like a millionaire even if your bank account is still operating on trial mode!"
  },
  {
    type: "Love Yourself ❤️",
    message: "If nobody buys you flowers this year, buy yourself some. At least you know your delivery address!"
  },
  {
    type: "Productivity Expert 💻",
    message: "May you become productive this year. Opening 15 tabs and watching YouTube does not count as research!"
  },
  {
    type: "Friendship Audit 🤝",
    message: "May your friends be loyal this year. Not people who say 'I'm outside' while they're still bathing!"
  },
];

    const wishBtn = document.getElementById("wishBtn");
    const wishResult = document.getElementById("wishResult");
    const nameInput = document.getElementById("name");

    wishBtn.addEventListener("click", () => {
      const name = nameInput.value.trim();

      if (!name) {
        nameInput.focus();
        nameInput.placeholder = "Please enter your name first!";
        return;
      }

      const randomWish =
        wishes[Math.floor(Math.random() * wishes.length)];

      wishResult.innerHTML = `
        <strong>Dear ${escapeHTML(name)},</strong>
        <br><br>
        ${randomWish.message}
        <br><br>
        <strong>YOUR TIME TO SHINE IS NOW. ✨</strong>
      `;

      wishResult.style.display = "block";


        document.getElementById("visitor-name").value = name;
        document.getElementById("comment").value = randomWish.message;
        sendBtn.click();
    }); 


form.addEventListener("submit", async (e) => {
    e.preventDefault();

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";

    try {
        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",
                body: JSON.stringify(
                    Object.fromEntries(new FormData(form))
                ),
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                }
            }
        );

        const result = await response.json();

        if (response.ok && result.success) {
            form.reset();
            sendBtn.textContent = "Send";
        } else {
            alert("Message could not be sent. Please try again.");
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = "Send";
    }
});

    function escapeHTML(value) {
      return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      })[char]);
    }


    // =====================================
    // FIREWORKS / PARTICLE ENGINE
    // =====================================

    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");

    let particles = [];
    let stars = [];
    let animationId = null;
    let activeUntil = 0;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: 75 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 1.8 + .3,
        opacity: Math.random()
      }));
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function createFirework(x, y) {
      const colors = [
        "#00d9ff",
        "#9b5cff",
        "#ffffff",
        "#ff48d8",
        "#ffcc66"
      ];

      const color = colors[
        Math.floor(Math.random() * colors.length)
      ];

      const amount = 55;

      for (let i = 0; i < amount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1.5;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          size: Math.random() * 2.5 + 1,
          color
        });
      }
    }

    function launchFireworks() {
      activeUntil = Date.now() + 7000;

      for (let i = 0; i < 7; i++) {
        setTimeout(() => {
          createFirework(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight * .65
          );
        }, i * 350);
      }

      startAnimation();
    }

    function startAnimation() {
      if (animationId !== null) return;
      animate();
    }

    function animate() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Background stars
      stars.forEach(star => {
        star.opacity += (Math.random() - .5) * .04;
        star.opacity = Math.max(.1, Math.min(1, star.opacity));

        ctx.globalAlpha = star.opacity;
        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;

      // Fireworks
      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;

        p.vy += .035;
        p.vx *= .99;
        p.alpha -= .012;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.alpha <= 0) {
          particles.splice(index, 1);
        }
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      if (particles.length > 0 || Date.now() < activeUntil) {
        if (Math.random() < .025 && Date.now() < activeUntil) {
          createFirework(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight * .6
          );
        }

        animationId = requestAnimationFrame(animate);
      } else {
        animationId = null;
      }
    }

    setTimeout(launchFireworks, 1000)

    // =====================================
    // CELEBRATE BUTTON
    // =====================================

    document.getElementById("celebrateBtn")
      .addEventListener("click", () => {
        launchFireworks();
      });


    // =====================================
    // SHARE BUTTON
    // =====================================

    document.getElementById("shareBtn")
      .addEventListener("click", async () => {
        const shareData = {
          title: "Happy New Year 2027!",
          text: "A new year, a new chapter! Experience this New Year celebration.",
          url: window.location.href
        };

        try {
          if (navigator.share) {
            await navigator.share(shareData);
          } else {
            await navigator.clipboard.writeText(
              window.location.href
            );

            alert("Link copied! Share it with your friends.");
          }
        } catch (error) {
          if (error.name !== "AbortError") {
            alert("Unable to share right now.");
          }
        }
      });
