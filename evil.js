/* This is an evil file. Attempts to manipulate it might result in dangerous reactions.*/
(async function () {
  function showInfo(msg) {
    const div = document.createElement("div");
    div.textContent = msg;
    div.style.cssText = `
      font-family: monospace;
      background: black;
      color: #0f0;
      padding: 8px;
      margin: 4px 0;
    `;
    document.body.appendChild(div);
  }
  const ua = navigator.userAgent;
  const lang = navigator.language;
  const screenSize = `${window.screen.width}x${window.screen.height}`;
  showInfo(`OS/Browser: ${ua}`);
  showInfo(`Screen resolution: ${screenSize}.`);
  showInfo(`Language: ${lang}.`);
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  showInfo(`Time: ${new Date().toLocaleTimeString()}`);
  if (navigator.getBattery) {
    try {
      const battery = await navigator.getBattery();
      showInfo(`The battery percentage is ${Math.round(battery.level * 100)}%. Pathetic.`);
    } catch (e) {}
  }
  if (document.referrer) {
    showInfo(`We know you came here from ${document.referrer}`);
  }
  let hoverTimer;
  document.body.addEventListener("mousemove", e => {
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      showInfo(`Mouse position: successfully logged to the server.`);
    }, 4000);
  });

  document.addEventListener("copy", () => {
    showInfo(`New action of type: copy`);
  });
  let lastKeyTime = 0;
  document.addEventListener("keydown", e => {
    const now = Date.now();
    if (lastKeyTime) {
      const diff = now - lastKeyTime;
      if (diff < 150) {
        showInfo(`Typing speed: ${diff}ms between keys.`);
      }
    }
    lastKeyTime = now;
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      showInfo(`Loading...`);
    } else {
      showInfo(`New action of type: new_tab`);
    }
  });
})();
