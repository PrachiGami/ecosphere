import React from "react";

function Graph({ title, color, values }) {

  const points = values
    .map((value, index) => `${index * 45},${150 - value}`)
    .join(" ");

  return (
    <div className="glass p-4">

      <h4 className="text-center text-white mb-3">
        {title}
      </h4>

      <svg width="100%" height="180" viewBox="0 0 320 180">

        <polyline
          fill="none"
          stroke={color}
          strokeWidth="4"
          points={points}
        />

        {
          values.map((value, index) => (
            <circle
              key={index}
              cx={index * 45}
              cy={150 - value}
              r="5"
              fill={color}
            />
          ))
        }

      </svg>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: "white",
          fontSize: "12px"
        }}
      >
        <span>12 AM</span>
        <span>6 AM</span>
        <span>12 PM</span>
        <span>6 PM</span>
      </div>

    </div>
  );
}

export default Graph;