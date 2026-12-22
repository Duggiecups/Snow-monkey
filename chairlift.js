AFRAME.registerComponent('chairlift', {
  init: function () {
    const env = document.querySelector('#environment');
    if (!env) return;

    // Lift poles
    env.innerHTML += `<a-cylinder position="-5 4 -10" radius="0.2" height="8" color="#555555"></a-cylinder>`;
    env.innerHTML += `<a-cylinder position="5 4 -10" radius="0.2" height="8" color="#555555"></a-cylinder>`;
    env.innerHTML += `<a-cylinder position="-5 6 -40" radius="0.2" height="12" color="#555555"></a-cylinder>`;
    env.innerHTML += `<a-cylinder position="5 6 -40" radius="0.2" height="12" color="#555555"></a-cylinder>`;

    // Cable
    env.innerHTML += `<a-cylinder position="0 7.5 -25" rotation="0 0 90" radius="0.05" height="50" color="#333333"></a-cylinder>`;

    // Moving chairs
    for (let i = 0; i < 4; i++) {
      const z = -10 - i * 8;
      env.innerHTML += `
        <a-box position="0 6.5 ${z}" width="1.2" height="0.3" depth="1.2" color="#FF4500"
               animation="property: position; to: 0 6.5 -45; dur: 20000; loop: true; easing: linear; dir: alternate">
        </a-box>
      `;
    }
  }
});
