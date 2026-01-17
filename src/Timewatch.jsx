import { useEffect, useRef, useState } from "react";
import "./Timewatch.css";

export default function Timer() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timer = useRef(null);
  const startTimeRef = useRef(0);
  const [krug, setKrug] = useState([]);

  function handleKrug() {
    if (!isRunning) return;
    setKrug((prev) => [...prev, elapsed]);
  }

  function viewHandleKrug() {
    return krug.map((el,index) => <div key={index}>{timer2(el)}</div>);
  }
  function handleStart() {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    startTimeRef.current = Date.now() - elapsed;
    setIsRunning(true);
    // console.log(startTimeRef.current);
  }
  function handleReset() {
    setIsRunning(false);
    setElapsed(0);
    setKrug([]);
    startTimeRef.current = 0;
  }

  function timer2(time) {
    let minutes = Math.floor((time / (1000 * 60)) % 60);
    let seconds = Math.floor((time / 1000) % 60);
    let milliseconds = Math.floor((time % 1000) / 10);

    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    milliseconds = String(milliseconds).padStart(2, "0");

    return (
      <div className="timer">
        {minutes}:{seconds}:{milliseconds}
      </div>
    );
  }

  useEffect(() => {
    if (!isRunning) return;
    if (isRunning) {
      timer.current = setInterval(() => {
        
        setElapsed(Date.now() - startTimeRef.current);
        
      }, 40);
      console.log(elapsed)
    }
    return () => {
      clearInterval(timer.current);
    };
  }, [isRunning]);

  return (
    <div className="main">
      <div>{timer2(elapsed)}</div>
      <div className="btns">
        <button
          className={!isRunning ? "active" : "noActive"}
          onClick={handleStart}
        >
          {!isRunning ? "Start" : "Stop"}
        </button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleKrug}>Круг</button>
      </div>

      <div>{viewHandleKrug()}</div>
    </div>
  );
}
