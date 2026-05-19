import React, { Component } from "react";
import { Link } from "react-router-dom";

class Navbar extends Component {
  render() {
    return (
      <div className="sidenav">
        <Link to="/">Home</Link>
        <Link to="/weapon">Weapons</Link>
        <Link to="/pvp">PvP</Link>
        <Link to="/players">Players</Link>
      </div>
    );
  }
}

export default Navbar;