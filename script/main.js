// Animation Timeline
const animationTimeline = () => {
  // Spit chars that needs to be animated individually
  const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
  const hbd = document.getElementsByClassName("wish-hbd")[0];

  textBoxChars.innerHTML = `<span>${textBoxChars.innerHTML
    .split("")
    .join("</span><span>")}</span`;

  hbd.innerHTML = `<span>${hbd.innerHTML
    .split("")
    .join("</span><span>")}</span`;

  const ideaTextTrans = {
    opacity: 0,
    y: -20,
    rotationX: 5,
    skewX: "15deg",
  };

  const ideaTextTransLeave = {
    opacity: 0,
    y: 20,
    rotationY: 5,
    skewX: "-15deg",
  };

  const tl = new TimelineMax();

  tl.to(".container", 0.1, {
    visibility: "visible",
  })
    .from(".one", 0.7, {
      opacity: 0,
      y: 10,
    })
    .from(".two", 0.4, {
      opacity: 0,
      y: 10,
    })
    .to(
      ".one",
      0.7,
      {
        opacity: 0,
        y: 10,
      },
      "+=2.5"
    )
    .to(
      ".two",
      0.7,
      {
        opacity: 0,
        y: 10,
      },
      "-=1"
    )
    .from(".three", 0.7, {
      opacity: 0,
      y: 10,
      // scale: 0.7
    })
    .to(
      ".three",
      0.7,
      {
        opacity: 0,
        y: 10,
      },
      "+=2"
    )
    .from(".four", 0.7, {
      scale: 0.2,
      opacity: 0,
    })
    .from(".fake-btn", 0.3, {
      scale: 0.2,
      opacity: 0,
    })
    .staggerTo(
      ".hbd-chatbox span",
      0.5,
      {
        visibility: "visible",
      },
      0.05
    )
    .to(".fake-btn", 0.1, {
      backgroundColor: "rgb(127, 206, 248)",
    })
    .to(
      ".four",
      0.5,
      {
        scale: 0.2,
        opacity: 0,
        y: -150,
      },
      "+=0.7"
    )
    .from(".idea-1", 0.7, ideaTextTrans)
    .to(".idea-1", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".idea-2", 0.7, ideaTextTrans)
    .to(".idea-2", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".idea-3", 0.7, ideaTextTrans)
    .to(".idea-3 strong", 0.5, {
      scale: 1.2,
      x: 10,
      backgroundColor: "rgb(21, 161, 237)",
      color: "#fff",
    })
    .to(".idea-3", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".idea-4", 0.7, ideaTextTrans)
    .to(".idea-4", 0.7, ideaTextTransLeave, "+=1.5")
    .from(
      ".idea-5",
      0.7,
      {
        rotationX: 15,
        rotationZ: -10,
        skewY: "-5deg",
        y: 50,
        z: 10,
        opacity: 0,
      },
      "+=0.5"
    )
    .to(
      ".idea-5 span",
      0.7,
      {
        rotation: 90,
        x: 8,
      },
      "+=0.4"
    )
    .to(
      ".idea-5",
      0.7,
      {
        scale: 0.2,
        opacity: 0,
      },
      "+=2"
    )
    .staggerFrom(
      ".idea-6 span",
      0.8,
      {
        scale: 3,
        opacity: 0,
        rotation: 15,
        ease: Expo.easeOut,
      },
      0.2
    )
    .staggerTo(
      ".idea-6 span",
      0.8,
      {
        scale: 3,
        opacity: 0,
        rotation: -15,
        ease: Expo.easeOut,
      },
      0.2,
      "+=1"
    )
    .staggerFromTo(
      ".baloons img",
      2.5,
      {
        opacity: 0.9,
        y: 1400,
      },
      {
        opacity: 1,
        y: -1000,
      },
      0.2
    )
    .from(
      ".girl-dp",
      0.5,
      {
        scale: 3.5,
        opacity: 0,
        x: 25,
        y: -25,
        rotationZ: -45,
      },
      "-=2"
    )
    .from(".hat", 0.5, {
      x: -100,
      y: 350,
      rotation: -180,
      opacity: 0,
    })
    .call(() => {
      // Play audio when proposal text appears
      const audio = document.getElementById('audio');
      if (audio) {
        audio.muted = false;
        audio.play().catch(err => console.log('Audio playback failed:', err));
      }
    })
    .staggerFrom(
      ".wish-hbd span",
      0.7,
      {
        opacity: 0,
        y: -50,
        // scale: 0.3,
        rotation: 150,
        skewX: "30deg",
        ease: Elastic.easeOut.config(1, 0.5),
      },
      0.1
    )
    .staggerFromTo(
      ".wish-hbd span",
      0.7,
      {
        scale: 1.4,
        rotationY: 150,
      },
      {
        scale: 1,
        rotationY: 0,
        color: "#ff69b4",
        ease: Expo.easeOut,
      },
      0.1,
      "party"
    )
    .from(
      ".wish h5",
      0.5,
      {
        opacity: 0,
        y: 10,
        skewX: "-15deg",
      },
      "party"
    )
    .staggerTo(
      ".eight svg",
      1.5,
      {
        visibility: "visible",
        opacity: 0,
        scale: 80,
        repeat: 3,
        repeatDelay: 1.4,
      },
      0.3
    )
    .to(".six", 0.5, {
      opacity: 0,
      y: 30,
      zIndex: "-1",
    })
    .staggerFrom(".nine p", 1, ideaTextTrans, 1.2)
    .call(() => {
      // Show buttons after animation
      const buttonContainer = document.getElementById("buttonContainer");
      if (buttonContainer) {
        buttonContainer.style.display = "block";
        TweenMax.from("#buttonContainer", 0.8, {
          opacity: 0,
          scale: 0.5,
          y: 20,
        });
      }
    })
    .to(
      ".last-smile",
      0.5,
      {
        rotation: 90,
      },
      "+=1"
    );

  // Setup button handlers
  setupButtons();
};

// Setup Yes/No button functionality
const setupButtons = () => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const buttonContainer = document.getElementById("buttonContainer");
  const yesResponse = document.getElementById("yesResponse");
  const replayBtn = document.getElementById("replay");

  if (yesBtn) {
    yesBtn.addEventListener("click", () => {
      buttonContainer.style.display = "none";
      yesResponse.style.display = "block";
      TweenMax.from("#yesResponse", 0.8, {
        opacity: 0,
        y: 20,
      });
      
      // Create hearts animation
      createHearts();
    });
  }

  if (noBtn) {
    let isMoving = false;
    
    // Move button to new random position
    const moveToNewPosition = () => {
      if (isMoving) return; // Prevent multiple moves at once
      isMoving = true;
      
      const noBtnRect = noBtn.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      
      // Get button dimensions
      const btnWidth = noBtnRect.width;
      const btnHeight = noBtnRect.height;
      
      // Calculate safe boundaries (with padding)
      const padding = 20;
      const minX = padding;
      const minY = padding;
      const maxX = viewportWidth - btnWidth - padding;
      const maxY = viewportHeight - btnHeight - padding;
      
      // Get current position
      const currentX = noBtnRect.left;
      const currentY = noBtnRect.top;
      
      // Generate new random position within bounds
      let newX, newY;
      let attempts = 0;
      const maxAttempts = 10;
      
      do {
        newX = minX + Math.random() * (maxX - minX);
        newY = minY + Math.random() * (maxY - minY);
        attempts++;
        
        // Ensure significant movement (at least 150px away)
        const distanceX = Math.abs(newX - currentX);
        const distanceY = Math.abs(newY - currentY);
        
        if (distanceX >= 150 && distanceY >= 100) {
          break; // Good position found
        }
        
        // If too close, try moving to opposite side
        if (attempts < maxAttempts && distanceX < 150) {
          newX = currentX < viewportWidth / 2 ? maxX : minX;
        }
        if (attempts < maxAttempts && distanceY < 100) {
          newY = currentY < viewportHeight / 2 ? maxY : minY;
        }
      } while (attempts < maxAttempts);
      
      // Ensure final position is within bounds
      newX = Math.max(minX, Math.min(maxX, newX));
      newY = Math.max(minY, Math.min(maxY, newY));
      
      // Use fixed positioning
      noBtn.style.position = "fixed";
      noBtn.style.zIndex = "10000";
      
      // Smooth animation to new position
      TweenMax.to(noBtn, 0.4, {
        left: newX + "px",
        top: newY + "px",
        ease: Power2.easeOut,
        onComplete: () => {
          isMoving = false; // Allow next move
        }
      });
    };
    
    // Move when mouse enters button
    noBtn.addEventListener("mouseenter", (e) => {
      e.preventDefault();
      moveToNewPosition();
    });
    
    // Move when mouse gets close to button
    document.addEventListener("mousemove", (e) => {
      const rect = noBtn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.sqrt(
        Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
      );
      
      // Move if mouse is close (within 100px) and button is not currently moving
      if (distance < 100 && !isMoving) {
        moveToNewPosition();
      }
    });

    // Prevent clicking - move instead
    noBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      moveToNewPosition();
      return false;
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      location.reload();
    });
  }
};


// Create hearts animation when Yes is clicked
const createHearts = () => {
  const hearts = ["💖", "💕", "💗", "💓", "💝", "💍"];
  const container = document.querySelector(".container");
  
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.position = "fixed";
      heart.style.fontSize = "30px";
      heart.style.left = Math.random() * window.innerWidth + "px";
      heart.style.top = Math.random() * window.innerHeight + "px";
      heart.style.zIndex = "9999";
      heart.style.pointerEvents = "none";
      container.appendChild(heart);
      
      TweenMax.to(heart, 2, {
        y: -200,
        opacity: 0,
        scale: 1.5,
        ease: Power2.easeOut,
        onComplete: () => heart.remove(),
      });
    }, i * 100);
  }
};

// Default data (embedded for standalone use)
const defaultData = {
  "name": "Cutu 💖",
  "greetingText": "You mean everything to me, my love!",
  "wishText": "Every future I imagine has you in it. You are my home, my heart, my forever. Will you make me the happiest person in the world? 💍💕",
  "imagePath": "img/vector.jpeg"
};

// Import the data to customize and insert them into page
const fetchData = () => {
  // Try to fetch from JSON file (works with server)
  fetch("customize.json")
    .then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error("File not found");
      }
    })
    .then((data) => {
      applyCustomData(data);
    })
    .catch((error) => {
      // If fetch fails (no server), use embedded data
      console.log("Using embedded data (opened directly without server)");
      applyCustomData(defaultData);
    });
};

// Apply custom data to the page
const applyCustomData = (data) => {
  Object.keys(data).map((customData) => {
    if (data[customData] !== "") {
      const element = document.getElementById(customData);
      if (element) {
        if (customData === "imagePath") {
          element.setAttribute("src", data[customData]);
        } else {
          element.innerText = data[customData];
        }
      }
    }
  });
};

// Run fetch and animation in sequence
const resolveFetch = () => {
  return new Promise((resolve, reject) => {
    fetchData();
    resolve("Fetch done!");
  });
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    resolveFetch().then(animationTimeline());
  });
} else {
  resolveFetch().then(animationTimeline());
}
