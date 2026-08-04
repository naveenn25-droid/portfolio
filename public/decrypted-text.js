/**
 * DecryptedText Effect (Vanilla JS Implementation)
 */
class DecryptedText {
  constructor(element, options = {}) {
    this.element = element;
    
    // Default options
    this.text = options.text || element.textContent || "";
    this.speed = options.speed ?? 50;
    this.maxIterations = options.maxIterations ?? 10;
    this.sequential = options.sequential ?? false;
    this.revealDirection = options.revealDirection || "start"; // "start", "end", "center"
    this.useOriginalCharsOnly = options.useOriginalCharsOnly ?? false;
    this.characters = options.characters || "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+";
    this.className = options.className || "";
    this.encryptedClassName = options.encryptedClassName || "";
    this.animateOn = options.animateOn || "hover"; // "hover", "click", "view", "inViewHover", "none"
    this.clickMode = options.clickMode || "once"; // "once", "toggle"

    // Internal state
    this.displayText = this.text;
    this.isAnimating = false;
    this.revealedIndices = new Set();
    this.hasAnimated = false;
    this.isDecrypted = this.animateOn !== "click";
    this.direction = "forward";
    this.intervalId = null;
    this.order = [];
    this.pointer = 0;

    // Cache available characters
    this.availableChars = this.useOriginalCharsOnly
      ? Array.from(new Set(this.text.split(""))).filter(char => char !== " ")
      : this.characters.split("");
      
    // Initialization
    this.initDOM();
    this.initTriggers();
    
    if (this.animateOn === "click") {
      this.encryptInstantly();
    } else {
      this.setDisplayText(this.text);
      this.isDecrypted = true;
      this.render();
    }
  }

  initDOM() {
    this.element.innerHTML = "";
    
    // Accessibility (Screen Readers)
    this.srSpan = document.createElement("span");
    this.srSpan.style.position = "absolute";
    this.srSpan.style.width = "1px";
    this.srSpan.style.height = "1px";
    this.srSpan.style.padding = "0";
    this.srSpan.style.margin = "-1px";
    this.srSpan.style.overflow = "hidden";
    this.srSpan.style.clip = "rect(0,0,0,0)";
    this.srSpan.style.border = "0";
    this.srSpan.textContent = this.text;
    this.element.appendChild(this.srSpan);

    // Visible Characters Container
    this.visibleSpan = document.createElement("span");
    this.visibleSpan.setAttribute("aria-hidden", "true");
    
    // We will render children spans inside visibleSpan
    this.charSpans = [];
    for (let i = 0; i < this.text.length; i++) {
      const span = document.createElement("span");
      this.charSpans.push(span);
      this.visibleSpan.appendChild(span);
    }
    this.element.appendChild(this.visibleSpan);
    
    // Ensure parent has appropriate styles if not already set
    if (!this.element.style.display && window.getComputedStyle(this.element).display === "inline") {
        this.element.style.display = "inline-block";
    }
    this.element.style.whiteSpace = "pre-wrap";
  }
  
  render() {
    const chars = this.displayText.split("");
    for (let i = 0; i < chars.length; i++) {
      const isRevealedOrDone = this.revealedIndices.has(i) || (!this.isAnimating && this.isDecrypted);
      
      this.charSpans[i].textContent = chars[i];
      this.charSpans[i].className = isRevealedOrDone ? this.className : this.encryptedClassName;
    }
  }

  setDisplayText(text) {
    this.displayText = text;
    this.render();
  }

  shuffleText(originalText, currentRevealed) {
    return originalText
      .split("")
      .map((char, i) => {
        if (char === " ") return " ";
        if (currentRevealed.has(i)) return originalText[i];
        return this.availableChars[Math.floor(Math.random() * this.availableChars.length)];
      })
      .join("");
  }

  computeOrder(len) {
    const order = [];
    if (len <= 0) return order;
    if (this.revealDirection === "start") {
      for (let i = 0; i < len; i++) order.push(i);
      return order;
    }
    if (this.revealDirection === "end") {
      for (let i = len - 1; i >= 0; i--) order.push(i);
      return order;
    }
    // center
    const middle = Math.floor(len / 2);
    let offset = 0;
    while (order.length < len) {
      if (offset % 2 === 0) {
        const idx = middle + offset / 2;
        if (idx >= 0 && idx < len) order.push(idx);
      } else {
        const idx = middle - Math.ceil(offset / 2);
        if (idx >= 0 && idx < len) order.push(idx);
      }
      offset++;
    }
    return order.slice(0, len);
  }

  fillAllIndices() {
    const s = new Set();
    for (let i = 0; i < this.text.length; i++) s.add(i);
    return s;
  }

  removeRandomIndices(set, count) {
    const arr = Array.from(set);
    for (let i = 0; i < count && arr.length > 0; i++) {
      const idx = Math.floor(Math.random() * arr.length);
      arr.splice(idx, 1);
    }
    return new Set(arr);
  }

  encryptInstantly() {
    this.revealedIndices = new Set();
    this.setDisplayText(this.shuffleText(this.text, this.revealedIndices));
    this.isDecrypted = false;
  }

  triggerDecrypt() {
    if (this.sequential) {
      this.order = this.computeOrder(this.text.length);
      this.pointer = 0;
      this.revealedIndices = new Set();
    } else {
      this.revealedIndices = new Set();
    }
    this.direction = "forward";
    this.isAnimating = true;
    this.startAnimation();
  }

  triggerReverse() {
    if (this.sequential) {
      this.order = this.computeOrder(this.text.length).slice().reverse();
      this.pointer = 0;
      this.revealedIndices = this.fillAllIndices();
      this.setDisplayText(this.shuffleText(this.text, this.fillAllIndices()));
    } else {
      this.revealedIndices = this.fillAllIndices();
      this.setDisplayText(this.shuffleText(this.text, this.fillAllIndices()));
    }
    this.direction = "reverse";
    this.isAnimating = true;
    this.startAnimation();
  }

  getNextIndex(revealedSet) {
    const textLength = this.text.length;
    switch (this.revealDirection) {
      case "start":
        return revealedSet.size;
      case "end":
        return textLength - 1 - revealedSet.size;
      case "center": {
        const middle = Math.floor(textLength / 2);
        const offset = Math.floor(revealedSet.size / 2);
        const nextIndex = revealedSet.size % 2 === 0 ? middle + offset : middle - offset - 1;

        if (nextIndex >= 0 && nextIndex < textLength && !revealedSet.has(nextIndex)) {
          return nextIndex;
        }

        for (let i = 0; i < textLength; i++) {
          if (!revealedSet.has(i)) return i;
        }
        return 0;
      }
      default:
        return revealedSet.size;
    }
  }

  startAnimation() {
    if (this.intervalId) clearInterval(this.intervalId);
    let currentIteration = 0;

    this.intervalId = setInterval(() => {
      let nextRevealed = new Set(this.revealedIndices);

      if (this.sequential) {
        if (this.direction === "forward") {
          if (nextRevealed.size < this.text.length) {
            const nextIndex = this.getNextIndex(nextRevealed);
            nextRevealed.add(nextIndex);
            this.revealedIndices = nextRevealed;
            this.setDisplayText(this.shuffleText(this.text, nextRevealed));
          } else {
            clearInterval(this.intervalId);
            this.isAnimating = false;
            this.isDecrypted = true;
            this.setDisplayText(this.text); // Fix: ensure it sets to final text
          }
        } else if (this.direction === "reverse") {
          if (this.pointer < this.order.length) {
            const idxToRemove = this.order[this.pointer++];
            nextRevealed.delete(idxToRemove);
            this.revealedIndices = nextRevealed;
            this.setDisplayText(this.shuffleText(this.text, nextRevealed));
            
            if (nextRevealed.size === 0) {
              clearInterval(this.intervalId);
              this.isAnimating = false;
              this.isDecrypted = false;
            }
          } else {
            clearInterval(this.intervalId);
            this.isAnimating = false;
            this.isDecrypted = false;
          }
        }
      } else {
        // Non-Sequential
        if (this.direction === "forward") {
          this.setDisplayText(this.shuffleText(this.text, nextRevealed));
          currentIteration++;
          if (currentIteration >= this.maxIterations) {
            clearInterval(this.intervalId);
            this.isAnimating = false;
            this.setDisplayText(this.text);
            this.isDecrypted = true;
          }
        } else if (this.direction === "reverse") {
          let currentSet = nextRevealed;
          if (currentSet.size === 0) {
            currentSet = this.fillAllIndices();
          }
          const removeCount = Math.max(1, Math.ceil(this.text.length / Math.max(1, this.maxIterations)));
          const nextSet = this.removeRandomIndices(currentSet, removeCount);
          
          this.revealedIndices = nextSet;
          this.setDisplayText(this.shuffleText(this.text, nextSet));
          
          currentIteration++;
          if (nextSet.size === 0 || currentIteration >= this.maxIterations) {
            clearInterval(this.intervalId);
            this.isAnimating = false;
            this.isDecrypted = false;
            this.setDisplayText(this.shuffleText(this.text, new Set()));
            this.revealedIndices = new Set();
          }
        }
      }
    }, this.speed);
  }

  /* Triggers */
  initTriggers() {
    // Hover
    if (this.animateOn === "hover" || this.animateOn === "inViewHover") {
      this.element.addEventListener("mouseenter", () => {
        if (this.isAnimating) return;
        this.revealedIndices = new Set();
        this.isDecrypted = false;
        this.setDisplayText(this.text);
        this.direction = "forward";
        this.isAnimating = true;
        this.startAnimation();
      });

      this.element.addEventListener("mouseleave", () => {
        clearInterval(this.intervalId);
        this.isAnimating = false;
        this.revealedIndices = new Set();
        this.setDisplayText(this.text);
        this.isDecrypted = true;
        this.direction = "forward";
      });
    }

    // Click
    if (this.animateOn === "click") {
      this.element.addEventListener("click", () => {
        if (this.clickMode === "once") {
          if (this.isDecrypted) return;
          this.direction = "forward";
          this.triggerDecrypt();
        } else if (this.clickMode === "toggle") {
          if (this.isDecrypted) {
            this.triggerReverse();
          } else {
            this.direction = "forward";
            this.triggerDecrypt();
          }
        }
      });
      // Set cursor pointer
      this.element.style.cursor = "pointer";
    }

    // View
    if (this.animateOn === "view" || this.animateOn === "inViewHover") {
      const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.triggerDecrypt();
            this.hasAnimated = true;
            if (this.animateOn === "view") {
              // Unobserve if it only animates on view (once)
              observer.unobserve(this.element);
            }
          }
        });
      };

      const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.1
      };

      this.observer = new IntersectionObserver(observerCallback, observerOptions);
      this.observer.observe(this.element);
    }
  }
}

// Export to global scope for the vanilla JS environment
window.DecryptedText = DecryptedText;
