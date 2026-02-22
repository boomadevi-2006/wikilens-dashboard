import { useEffect, useRef, useState } from 'react';
import './RealTimeCounter.css';

function RealTimeCounter() {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const [step, setStep] = useState(1);
  const timerRef = useRef(null);

  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (running) {
      timerRef.current = setInterval(() => {
        setCount((prev) => prev + step);
      }, speed);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [running, speed, step]);

  const toggle = () => setRunning((v) => !v);
  const reset = () => setCount(0);

  return (
    <div className="rtc">
      <div className="rtc-top">
        <div className="rtc-count" aria-live="polite">{count}</div>
        <div className="rtc-indicator">
          <span className={`rtc-dot${running ? ' running' : ''}`} aria-hidden="true" />
          <span>{running ? 'Running' : 'Stopped'}</span>
        </div>
      </div>

      <div className="rtc-controls">
        <button
          type="button"
          className={`rtc-button${running ? '' : ' primary'}`}
          onClick={toggle}
        >
          {running ? 'Stop' : 'Start'}
        </button>
        <button type="button" className="rtc-button" onClick={reset}>
          Reset
        </button>
      </div>

      <div className="rtc-selects">
        <label>
          <span style={{ marginRight: 6 }}>Speed</span>
          <select
            className="rtc-select"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          >
            <option value={2000}>2s</option>
            <option value={1000}>1s</option>
            <option value={500}>0.5s</option>
            <option value={100}>0.1s</option>
          </select>
        </label>

        <label>
          <span style={{ marginRight: 6 }}>Step</span>
          <select
            className="rtc-select"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          >
            <option value={1}>1</option>
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={100}>100</option>
          </select>
        </label>
      </div>
    </div>
  );
}

export default RealTimeCounter;
export { RealTimeCounter };
