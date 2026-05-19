import React, { Component } from "react";
import { players } from "../data/player";

class PlayersPage extends Component {
  render() {
    return (
      <div>
        <h1>Famous PvP Players</h1>

        {players.map((p, i) => (
          <div key={i} className="card">
            
            <img
              src={p.image}
              alt={p.name}
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "8px",
                objectFit: "cover"
              }}
            />

            <div>
              <h3>{p.name}</h3>
              <p>{p.style}</p>

              <a href={p.link} target="_blank" rel="noreferrer">
              View channel
              </a>
            </div>
          </div>
        ))}
      </div>
    );
  }
}
export default PlayersPage;