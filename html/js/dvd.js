(function () {
  const el = document.getElementById("dvd");

  let x = 60;
  let y = 80;
  let vx = 3;
  let vy = 2.5;
  let w = 0;
  let h = 0;

  function randomColor() {
    return `hsl(${Math.floor(Math.random() * 360)}, 90%, 55%)`;
  }

  function measure() {
    const rect = el.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
  }

  function setColor() {
    const color = randomColor();
    el.style.color = color;
    el.style.borderColor = color;
    el.style.boxShadow = `0 0 18px ${color}`;
  }

  function tick() {
    const maxX = window.innerWidth - w;
    const maxY = window.innerHeight - h;

    x += vx;
    y += vy;

    if (x <= 0) {
      x = 1;
      vx = Math.abs(vx);
      setColor();
    } else if (x >= maxX) {
      x = maxX - 1;
      vx = -Math.abs(vx);
      setColor();
    }

    if (y <= 0) {
      y = 1;
      vy = Math.abs(vy);
      setColor();
    } else if (y >= maxY) {
      y = maxY - 1;
      vy = -Math.abs(vy);
      setColor();
    }

    el.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(tick);
  }

  setColor();
  measure();
  window.addEventListener("resize", measure);
  requestAnimationFrame(tick);
})();
