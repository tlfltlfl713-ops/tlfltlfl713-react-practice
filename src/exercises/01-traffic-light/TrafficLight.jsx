import { useState } from "react";
import "./TrafficLight.css";

const SIGNALS = ["red", "yellow", "green"];
const MESSAGES = {
  red: "멈추세요!",
  yellow: "주의하세요!",
  green: "출발하세요!",
};

function TrafficLight() {
  const [signal, setSignal] = useState("red");

  const handleNext = () => {
    const index = SIGNALS.indexOf(signal);
    setSignal(SIGNALS[(index + 1) % SIGNALS.length]);
  };

  const handlePrev = () => {
    const index = SIGNALS.indexOf(signal);
    setSignal(SIGNALS[(index - 1 + SIGNALS.length) % SIGNALS.length]);
  };

  const handleReset = () => {
    setSignal("red");
  };

  return (
    <main className="traffic-app" data-signal={signal}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        {SIGNALS.map((color) => (
          <div
            key={color}
            className={`light ${color} ${signal === color ? "active" : ""}`}
          ></div>
        ))}
      </div>

      <p className="message">{MESSAGES[signal]}</p>

      <div className="actions">
        <button type="button" onClick={handleNext}>
          신호 변경하기
        </button>
        <button type="button" onClick={handlePrev}>
          이전 신호
        </button>
        <button type="button" onClick={handleReset}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
