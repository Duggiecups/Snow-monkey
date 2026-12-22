AFRAME.registerComponent('teleports', {
  init: function () {
    const scene = document.querySelector('a-scene');

    // Teleport to summit
    const summit = document.createElement('a-cylinder');
    summit.setAttribute('position', '0 0.1 -50');
    summit.setAttribute('radius', '1.5');
    summit.setAttribute('height', '0.2');
    summit.setAttribute('color', '#00FF00');
    summit.setAttribute('class', 'teleport');
    summit.setAttribute('data-target', '0 5 -70');
    scene.appendChild(summit);

    // Teleport to lodge
    const lodgeTp = document.createElement('a-cylinder');
    lodgeTp.setAttribute('position', '0 0.1 8');
    lodgeTp.setAttribute('radius', '1.5');
    lodgeTp.setAttribute('height', '0.2');
    lodgeTp.setAttribute('color', '#FFD700');
    lodgeTp.setAttribute('class', 'teleport');
    lodgeTp.setAttribute('data-target', '0 1.6 2');
    scene.appendChild(lodgeTp);

    // Click/trigger to teleport
    scene.addEventListener('click', (e) => {
      if (e.target.classList && e.target.classList.contains('teleport')) {
        const target = e.target.getAttribute('data-target');
        const rig = document.querySelector('#rig');
        if (rig && target) {
          rig.setAttribute('position', target);
        }
      }
    });
  }
});
