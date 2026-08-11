import React, { useEffect, useState } from "react";
import "./Loading.css";

function Loading({ onFinish }) {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHide(true);

      setTimeout(() => {
        if (onFinish) {
          onFinish();
        }
      }, 700);
    }, 3500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`loading-screen ${hide ? "hide" : ""}`}>
      <div className="loader-content">

        <div className="logo-circle">
          <div className="outer-ring"></div>

          <div className="inner-circle">
            <span>LR</span>
          </div>
        </div>

        <h1 className="title">
          Lakshaya AI OS
        </h1>

        <p className="subtitle">
          Initializing AI Portfolio...
        </p>

        <div className="progress-container">
          <div className="progress"></div>
        </div>

      </div>
    </div>
  );
}

export default Loading;