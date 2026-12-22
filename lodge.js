AFRAME.registerComponent('lodge', {
  init: function () {
    const env = document.querySelector('#environment');
    if (!env) return;

    // Lodge building
    env.innerHTML += `<a-box position="0 2 5" width="12" height="4" depth="8" color="#8B4513"></a-box>`;
    env.innerHTML += `<a-box position="0 4.5 5" width="13" height="0.5" depth="9" color="#A0522D"></a-box>`;
    // Door
    env.innerHTML += `<a-box position="0 1.5 9.1" width="2" height="3" depth="0.2" color="#654321"></a-box>`;
    // Windows
    env.innerHTML += `<a-box position="-3 2.5 9.1" width="1.5" height="1.5" depth="0.1" color="#87CEEB"></a-box>`;
    env.innerHTML += `<a-box position="3 2.5 9.1" width="1.5" height="1.5" depth="0.1" color="#87CEEB"></a-box>`;
    // Fireplace glow
    env.innerHTML += `<a-sphere position="0 1 5" radius="0.8" color="#FF4500"></a-sphere>`;
  }
});
