AFRAME.registerComponent('extra-monkeys', {
  init: function () {
    const monkeys = document.querySelector('#monkeys');
    if (!monkeys) return;

    const colors = ["#8B4513", "#D2691E", "#A0522D", "#CD853F", "#DEB887"];
    const spots = [
      [18, -22], [-12, -16], [8, -32], [-22, -28], [0, -12], [15, -40]
    ];

    spots.forEach(([x, z], i) => {
      const color = colors[i % colors.length];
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
