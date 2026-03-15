import { useEffect, useRef, useState } from "react";
import "./StopWatch.css";

function StopWatch() {
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [passedTimer, setPassedTimer] = useState(0);

  const startTimerRef = useRef(0);
  const intervalIdRef = useRef(null);

  useEffect(() => {
    if (isTimerRunning) {
      intervalIdRef.current = setInterval(() => {
        setPassedTimer(Date.now() - startTimerRef.current);
      }, 10);
    }

    return () => {
      clearInterval(intervalIdRef.current);
    };
  }, [isTimerRunning]);

  function start() {
    if (isTimerRunning) return;
    setIsTimerRunning(true);
    startTimerRef.current = Date.now() - passedTimer;
  }

  function stop() {
    setIsTimerRunning(false);
  }

  function reset() {
    setIsTimerRunning(false);
    setPassedTimer(0);
  }

  function formattingTimer() {
    const hours = Math.floor(passedTimer / (1000 * 60 * 60));
    const minutes = Math.floor((passedTimer / (1000 * 60)) % 60);
    const seconds = Math.floor((passedTimer / 1000) % 60);
    const milliseconds = Math.floor((passedTimer % 1000) / 10);

    return `${String(hours).padStart(2, 0)} : 
            ${String(minutes).padStart(2, 0)} : 
            ${String(seconds).padStart(2, 0)} : 
            ${String(milliseconds).padStart(2, 0)}`;
  }

  return (
    <div id="container">
      <span className="clockDisplay">
        <h1>{formattingTimer()}</h1>
      </span>

      <button className="clockButtons" id="stopBtn" onClick={stop}>
        Stop
      </button>
      <button className="clockButtons" id="resumeBtn" onClick={start}>
        Start
      </button>
      <button className="clockButtons" id="resetBtn" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

export default StopWatch;
