AFRAME.registerComponent('falling-snow', {
  init: function () {
    const scene = document.querySelector('a-scene');
    for (let i = 0; i < 150; i++) {
      const x = (Math.random() - 0.5) * 80;
      const y = Math.random() * 20 + 5;
      const z = (Math.random() - 0.5) * 80 - 20;
      const flake = document.createElement('a-sphere');
      flake.setAttribute('position', `${x} ${y} ${z}`);
      flake.setAttribute('radius', '0.05');
      flake.setAttribute('color', '#FFFFFF');
      flake.setAttribute('animation', `property: position; to: ${x} -2 ${z}; dur: ${3000 + Math.random() * 4000}; loop: true; easing: linear`);
      scene.appendChild(flake);
    }
  }
});
