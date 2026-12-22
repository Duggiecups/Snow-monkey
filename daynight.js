AFRAME.registerComponent('day-night', {
  init: function () {
    const sky = document.querySelector('a-sky');
    let isDay = true;

    setInterval(() => {
      isDay = !isDay;
      if (isDay) {
        sky.setAttribute('color', '#87CEEB');
        sky.setAttribute('animation', 'property: color; to: #87CEEB; dur: 3000');
      } else {
        sky.setAttribute('color', '#0A0A2A');
        sky.setAttribute('animation', 'property: color; to: #0A0A2A; dur: 3000');
      }
    }, 20000); // switches every 20 seconds
  }
});
