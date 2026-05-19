import React, { Component } from "react";

class HomePage extends Component {
  render() {
    return (
      <div className="home-container">
        <h1 className="home-title">Babo MC</h1>

        <p className="home-text">
          Dobrodošli na Babo MC Wiki. Ovaj projekt je Minecraft PvP informativni centar izgrađen pomoću Reacta. Sadrži detaljne podatke o oružju, PvP gamemodovima i poznatim PvP igračima.
        </p>

        <p className="home-text">
          Cilj ovog projekta je demonstrirati osnove Reacta kao što su komponente, props, upravljanje stanjem i usmjeravanje između stranica.
        </p>

        <p className="home-text">
          Krećite se pomoću sidebara s lijeve strane kako biste istražili različite dijelove wikija.
        </p>

        <p className="home-text">
          Ovaj projekt simulira pravo wiki sučelje slično stranicama dokumentacije zajednice Minecraft.
        </p>

        <p>Inspiracija: <a href="https://minecraft.wiki/">Minecraft Wiki</a></p>
      </div>
    );
  }
}

export default HomePage;