import React from "react";

function Entity({ entityHealth, entityName }) {
  // Inline style to dynamically update the bar width
  const barStyle = { width: entityHealth + "%" };

  return (
    <section className="container">
      <h2>{entityName} Health</h2>
      <div className="healthbar">
        <div className="healthbar__value" style={barStyle}></div>
      </div>
    </section>
  );
}

export default Entity;