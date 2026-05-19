import React, { Component } from "react";
import { pvpModes } from "../data/pvp";

class PvPPage extends Component {
  render() {
    return (
      <div>
        <h1>PvP Modes</h1>

        {pvpModes.map((mode, i) => (
          <div key={i} className="card">
            <h3>{mode.name}</h3>
            <p>{mode.description}</p>

            <strong>Kits:</strong>
            <ul>
              {mode.kits.map((k, i2) => (
                <li key={i2}>{k}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
}

export default PvPPage;