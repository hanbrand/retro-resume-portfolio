export const initBoot = (onComplete: () => void) => {
  const app = document.querySelector<HTMLDivElement>('#app')!;
  
  // Clear app
  app.innerHTML = '';

  // Container for boot/login
  const bootContainer = document.createElement('div');
  bootContainer.id = 'boot-container';
  bootContainer.style.width = '100%';
  bootContainer.style.height = '100%';
  bootContainer.style.background = '#000';
  bootContainer.style.display = 'flex';
  bootContainer.style.flexDirection = 'column';
  bootContainer.style.alignItems = 'center';
  bootContainer.style.justifyContent = 'center';
  app.appendChild(bootContainer);

  // 1. Boot Logo Screen
  const renderBootScreen = () => {
    bootContainer.innerHTML = `
      <div class="boot-screen">
        <img src="/assets/boot/boot-wordmark.webp" alt="Portfolio" class="boot-logo" />
        <div class="loading-bar-container" role="progressbar" aria-label="Loading Windows XP">
          <div class="loading-bar" aria-hidden="true"></div>
        </div>
      </div>
    `;
    
    // Auto transition after 3s
    setTimeout(() => {
      renderLoginScreen();
    }, 3000);
  };

  // Preload startup sound during boot so the chime is ready the moment
  // the user clicks their account on the login screen.
  const startupSound = new Audio('/assets/sounds/windows-xp-startup.mp3');
  startupSound.preload = 'auto';
  startupSound.volume = 0.85;

  // 2. Login Screen
  const renderLoginScreen = () => {
    // Blue background for login
    bootContainer.style.background = '#00309C'; // XP Login Blue
    bootContainer.style.transition = 'background 0.5s';

    // The cue and account share a responsive grid, keeping the arrow anchored to its target.
    bootContainer.innerHTML = `
      <div class="login-screen">
        <div class="login-left">
          <div class="login-cue-copy">
            <h1>Come on in!</h1>
          </div>
          <svg class="login-arrow" viewBox="0 0 210 100" fill="none" aria-hidden="true" focusable="false">
            <g class="login-arrow-wide">
              <path d="M12 32 C35 70 99 88 113 51 C128 10 77 1 74 31 C71 61 123 50 170 50 L202 50" />
              <path d="M190 40 L202 50 L190 60" />
            </g>
            <g class="login-arrow-compact">
              <path d="M128 12 C174 12 176 54 134 56 C94 58 83 24 108 26 C142 29 134 70 66 66 C48 65 40 70 40 78 L40 94" />
              <path d="M30 82 L40 94 L50 82" />
            </g>
          </svg>
        </div>
        <div class="login-right">
          <button class="user-account" type="button" aria-describedby="login-instruction">
            <div class="user-icon-frame">
              <img src="/assets/user/me.jpg" alt="Brandon Han" class="user-icon" />
            </div>
            <div class="user-details">
              <span class="user-name">Brandon Han</span>
              <span class="user-status">Software Engineer</span>
            </div>
          </button>
          <p class="login-instruction" id="login-instruction">Select my profile to explore the desktop.</p>
        </div>
      </div>
      <div class="login-footer">
        <div class="footer-action">
           <img src="/assets/desktop/start-button.webp" style="filter: grayscale(1); width: 20px; height: 20px; display: none;" /> 
           <!-- Placeholder for turn off computer -->
           <span>Turn off computer</span>
        </div>
      </div>
    `;

    // Add click handler
    const userBtn = bootContainer.querySelector('.user-account') as HTMLElement;
    
    let loggingIn = false;
    const handleLogin = () => {
       if (loggingIn) return;
       loggingIn = true;

       // Kick off the Windows XP startup chime. Browsers require a user
       // gesture to play audio, and this click counts as one.
       try {
         startupSound.currentTime = 0;
         const playPromise = startupSound.play();
         if (playPromise && typeof playPromise.catch === 'function') {
           playPromise.catch(() => { /* ignore autoplay failures */ });
         }
       } catch { /* no-op */ }

       // Visually acknowledge the click, then fade to desktop on a beat
       // that matches the chime's intro.
       userBtn.style.pointerEvents = 'none';
       userBtn.classList.add('logging-in');
       bootContainer.style.transition = 'opacity 0.8s ease-out, background 0.5s';
       bootContainer.style.opacity = '0';

       setTimeout(() => {
         onComplete(); // callback to load desktop
       }, 1200);
    };

    userBtn.onclick = handleLogin;
  };

  renderBootScreen();
};
