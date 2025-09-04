// src/components/Loading.js
import React from "react";
import ReactLoading from "react-loading";

const Loading = ({ type = "spinningBubbles", color = "#10B981", height = 80, width = 80 }) => {
  return (
    <div className="flex items-center justify-center h-screen" style={{
      position: "fixed",
      top: 0,
      left: 0,
      height: "100vh",
      width: "100vw",
      backgroundColor: "rgba(255, 255, 255, 0.7)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999
    }}>
      <ReactLoading type={type} color={color} height={height} width={width} />
    </div>
  );
};

export default Loading;
