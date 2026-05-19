import React, { Component } from "react";
import { weapons } from "../data/weapons";

class WeaponCard extends Component {
  render() {
    const { weapon, onLike, isLiked } = this.props;

    return (
      <div className="card">

        <img
          src={weapon.image}
          alt={weapon.name}
          style={{ width: "100px", height: "100px", objectFit: "contain" }}
        />

        <h3>
          {weapon.name}{" "}
          <span
            onClick={onLike}
            style={{ cursor: "pointer", color: isLiked ? "#55ff55" : "#888" }}
          >
            {isLiked ? "★" : "☆"}
          </span>
        </h3>

        <p>Type: {weapon.type}</p>
        <p>Damage: {weapon.damage}</p>

        <ul>
          {weapon.enchants.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      </div>
    );
  }
}

class WeaponsPage extends Component {
  state = {
    search: "",
    filter: "All",
    liked: []
  };

  toggleLike = (name) => {
    this.setState((prev) => {
      const exists = prev.liked.includes(name);
      return {
        liked: exists
          ? prev.liked.filter((w) => w !== name)
          : [...prev.liked, name]
      };
    });
  };

  render() {
    const { search, filter, liked } = this.state;

    let filtered = weapons.filter((w) =>
      w.name.toLowerCase().includes(search.toLowerCase())
    );

    if (filter !== "All") {
      filtered = filtered.filter((w) => w.name === filter);
    }

    return (
      <div>
        <h1>Weapons</h1>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search weapons..."
          value={search}
          onChange={(e) => this.setState({ search: e.target.value })}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />

        {/* FILTER */}
        <select
          value={filter}
          onChange={(e) => this.setState({ filter: e.target.value })}
          style={{ padding: "8px", marginBottom: "20px" }}
        >
          <option value="All">All</option>
          {weapons.map((w, i) => (
            <option key={i} value={w.name}>
              {w.name}
            </option>
          ))}
        </select>

        {/* WEAPONS */}
        {filtered.map((w, i) => (
          <WeaponCard
            key={i}
            weapon={w}
            onLike={() => this.toggleLike(w.name)}
            isLiked={liked.includes(w.name)}
          />
        ))}
      </div>
    );
  }
}

export default WeaponsPage;