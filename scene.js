AFRAME.registerComponent('snow-monkeys-scene', {
  init: function () {
    const env = document.querySelector('#environment');
    const monkeys = document.querySelector('#monkeys');

    // Ground
    env.innerHTML += `<a-plane position="0 0 -60" rotation="-90 0 0" width="200" height="200" color="#F8F8FF"></a-plane>`;

    // Slopes
    env.innerHTML += `<a-box position="0 -4 -40" rotation="-22 0 0" width="80" height="1" depth="90" color="#FFFFFF"></a-box>`;
    env.innerHTML += `<a-box position="-35 -3 -45" rotation="-16 25 0" width="45" height="1" depth="60" color="#F0F8FF"></a-box>`;
    env.innerHTML += `<a-box position="40 -5 -50" rotation="-28 -20 0" width="50" height="1" depth="70" color="#E6E6FA"></a-box>`;

    // Mountains
    env.innerHTML += `<a-cone position="-30 5 -40" radius-bottom="15" radius-top="0" height="28" color="#E0FFFF"></a-cone>`;
    env.innerHTML += `<a-cone position="35 6 -55" radius-bottom="18" radius-top="0" height="32" color="#F5F5F5"></a-cone>`;
    env.innerHTML += `<a-cone position="0 10 -80" radius-bottom="22" radius-top="0" height="40" color="#FFFFFF"></a-cone>`;

    // Trees
    const trees = [
      [-12, -22], [10, -28], [-18, -35], [15, -18], [-5, -12], [25, -30]
    ];
    trees.forEach(([x, z]) => {
      env.innerHTML += `
        <a-cylinder position="${x} 1 ${z}" radius="0.3" height="2" color="#228B22"></a-cylinder>
        <a-cone position="${x} 2.5 ${z}" radius-bottom="1.2" radius-top="0" height="2" color="#006400"></a-cone>
      `;
    });

    // Monkeys
    const monkeyColors = ["#8B4513", "#D2691E", "#A0522D", "#CD853F"];
    const positions = [[5, -15], [-6, -18], [0, -25], [12, -20]];
    positions.forEach(([x, z], i) => {
      const color = monkeyColors[i % monkeyColors.length];
      monkeys.innerHTML += `
        <a-sphere position="${x} 2.5 ${z}" radius="0.4" color="${color}"></a-sphere>
        <a-sphere position="${x} 3.0 ${z}" radius="0.25" color="${color}"></a-sphere>
        <a-sphere position="${x-0.1} 3.1 ${z-0.2}" radius="0.06" color="#000"></a-sphere>
        <a-sphere position="${x+0.1} 3.1 ${z-0.2}" radius="0.06" color="#000"></a-sphere>
        <a-cylinder position="${x} 2.9 ${z-0.3}" rotation="90 0 0" radius="0.05" height="0.12" color="#FFB6C1"></a-cylinder>
        <a-sphere position="${x-0.35} 2.6 ${z}" radius="0.1" color="${color}"></a-sphere>
        <a-sphere position="${x+0.35} 2.6 ${z}" radius="0.1" color="${color}"></a-sphere>
      `;
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('a-scene').setAttribute('snow-monkeys-scene', '');
});
