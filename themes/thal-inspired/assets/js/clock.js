const clockFace = document.getElementById("clockFace");

if (clockFace) {
  /* Generate clock face */
  const marks = Array.from({ length: 60 }, (_, i) => {
    const major = i % 5 === 0;

    return `
      <line
        x1="120" y1="12"
        x2="120" y2="${major ? 25 : 18}"
        class="clock-mark ${major ? "major" : ""}"
        transform="rotate(${i * 6} 120 120)"
      />
    `;
  }).join("");

  const numerals = Array.from({ length: 12 }, (_, i) => {
    const number = i + 1;
    const angle = (number * Math.PI) / 6;

    const x = 120 + Math.sin(angle) * 82;
    const y = 120 - Math.cos(angle) * 82;

    return `
      <text
        x="${x}"
        y="${y}"
        class="clock-number"
        text-anchor="middle"
        dominant-baseline="middle"
      >${number}</text>
    `;
  }).join("");

  clockFace.innerHTML = `
    <svg viewBox="0 0 240 240" role="img"
         aria-label="Live analogue clock showing local time">
      <circle cx="120" cy="120" r="113" class="clock-ring"/>
      <circle cx="120" cy="120" r="106" class="clock-inner-ring"/>

      ${marks}
      ${numerals}

      <g id="hourHand">
        <line x1="120" y1="120" x2="120" y2="76"
              class="clock-hour-hand"/>
      </g>

      <g id="minuteHand">
        <line x1="120" y1="120" x2="120" y2="48"
              class="clock-minute-hand"/>
      </g>

      <g id="secondHand">
        <line x1="120" y1="137" x2="120" y2="34"
              class="clock-second-hand"/>
      </g>

      <circle cx="120" cy="120" r="4" class="clock-center"/>
    </svg>
  `;

  const hourHand = document.getElementById("hourHand");
  const minuteHand = document.getElementById("minuteHand");
  const secondHand = document.getElementById("secondHand");

  function updateClock() {
    const now = new Date();

    const milliseconds = now.getMilliseconds();
    const seconds = now.getSeconds() + milliseconds / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    const secondAngle = seconds * 6;
    const minuteAngle = minutes * 6;
    const hourAngle = hours * 30;

    secondHand.setAttribute("transform", `rotate(${secondAngle} 120 120)`);
    minuteHand.setAttribute("transform", `rotate(${minuteAngle} 120 120)`);
    hourHand.setAttribute("transform", `rotate(${hourAngle} 120 120)`);
  }

  updateClock();

  /* Read real time instead of accumulating artificial seconds */
  setInterval(updateClock, 40);
}
