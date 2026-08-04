/**
 * ScrambledText Effect (Vanilla JS Implementation without GSAP)
 */
class ScrambledText {
  constructor(element, options = {}) {
    this.element = element;
    
    // Options
    this.radius = options.radius ?? 100;
    this.duration = options.duration ?? 1.2; // in seconds
    this.speed = options.speed ?? 0.5; // used to calculate interval (1 / speed * some base ms)
    this.scrambleChars = options.scrambleChars || '.:';
    this.className = options.className || '';
    
    // We will parse the text and replace it with spans
    this.originalText = this.element.textContent.trim();
    this.chars = [];
    this.animations = new Map(); // stores state for each char
    
    // Base interval in ms (smaller speed means faster interval? 
    // Wait, in React code: speed is 0.5. Let's make interval = 50ms / speed.
    this.intervalMs = 50 / Math.max(0.1, this.speed);

    this.initDOM();
    this.initTriggers();
  }

  initDOM() {
    this.element.innerHTML = '';
    
    // Accessibility
    const srSpan = document.createElement('span');
    srSpan.style.position = 'absolute';
    srSpan.style.width = '1px';
    srSpan.style.height = '1px';
    srSpan.style.padding = '0';
    srSpan.style.margin = '-1px';
    srSpan.style.overflow = 'hidden';
    srSpan.style.clip = 'rect(0,0,0,0)';
    srSpan.style.border = '0';
    srSpan.textContent = this.originalText;
    this.element.appendChild(srSpan);

    const visibleSpan = document.createElement('span');
    visibleSpan.setAttribute('aria-hidden', 'true');
    
    if (this.className) {
      this.element.classList.add(this.className);
    }
    
    const textChars = this.originalText.split('');
    
    textChars.forEach(char => {
      const charSpan = document.createElement('span');
      charSpan.textContent = char;
      charSpan.dataset.content = char; // Store original
      charSpan.className = 'scramble-char';
      
      // Keep spaces as spaces to maintain layout
      if (char === ' ' || char === '\n') {
          charSpan.style.whiteSpace = 'pre';
      }
      
      this.chars.push(charSpan);
      visibleSpan.appendChild(charSpan);
    });
    
    this.element.appendChild(visibleSpan);
  }

  handleMove = (e) => {
    this.chars.forEach(c => {
      const rect = c.getBoundingClientRect();
      const left = rect.left;
      const top = rect.top;
      const width = rect.width;
      const height = rect.height;
      
      // Calculate center of character
      const charX = left + width / 2;
      const charY = top + height / 2;
      
      const dx = e.clientX - charX;
      const dy = e.clientY - charY;
      const dist = Math.hypot(dx, dy);

      if (dist < this.radius) {
        this.triggerScramble(c, dist);
      }
    });
  };

  triggerScramble(charSpan, dist) {
    const originalChar = charSpan.dataset.content;
    if (originalChar === ' ' || originalChar === '\n') return; // Don't scramble spaces

    // Calculate how long this character should scramble for
    const effectDurationSec = this.duration * (1 - dist / this.radius);
    if (effectDurationSec <= 0) return;

    let intervalId;
    // Clear existing timeout for this char to extend it, but KEEP the interval
    if (this.animations.has(charSpan)) {
      const existing = this.animations.get(charSpan);
      clearTimeout(existing.timeoutId);
      intervalId = existing.intervalId;
    } else {
      // Set up the scrambling interval only if it's not already scrambling
      intervalId = setInterval(() => {
        const randomChar = this.scrambleChars[Math.floor(Math.random() * this.scrambleChars.length)];
        charSpan.textContent = randomChar;
      }, this.intervalMs);
    }

    // Set up the timeout to restore the original character
    const timeoutId = setTimeout(() => {
      clearInterval(intervalId);
      charSpan.textContent = originalChar;
      this.animations.delete(charSpan);
    }, effectDurationSec * 1000);

    this.animations.set(charSpan, { intervalId, timeoutId });
  }

  initTriggers() {
    window.addEventListener('pointermove', this.handleMove);
  }

  destroy() {
    window.removeEventListener('pointermove', this.handleMove);
    this.animations.forEach(({ intervalId, timeoutId }, charSpan) => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
      charSpan.textContent = charSpan.dataset.content;
    });
    this.animations.clear();
  }
}

window.ScrambledText = ScrambledText;
