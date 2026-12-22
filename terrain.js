AFRAME.registerComponent('extra-terrain', {
  init: function () {
    const env = document.querySelector('#environment');
    if (!env) return;

    // Extra slopes
    env.innerHTML += `<a-box position="15 -3 -30" rotation="-18 -10 0" width="35" height="1" depth="45" color="#FFFFFF"></a-box>`;
    env.innerHTML += `<a-box position="-20 -2 -25" rotation="-14 15 0" width="30" height="1" depth="40" color="#F0F8FF"></a-box>`;

    // More mountains
    env.innerHTML += `<a-cone position="25 4 -35" radius-bottom="11" radius-top="0" height="20" color="#E6E6FA"></a-cone>`;
    env.innerHTML += `<a-cone position="-15 3 -20" radius-bottom="9" radius-top="0" height="16" color="#FFFFFF"></a-cone>`;

    // More trees
    const moreTrees = [[8, -12], [-8, -30], [20, -25], [-25, -40], [5, -35]];
    moreTrees.forEach(([x, z]) => {
      env.innerHTML += `
        <a-cylinder position="${x} 1 ${z}" radius="0.28" height="1.9" color="#228B22"></a-cylinder>
        <a-cone position="${x} 2.4 ${z}" radius-bottom="1.1" radius-top="0" height="1.9" color="#006400"></a-cone>
      `;
    });
  }
});
