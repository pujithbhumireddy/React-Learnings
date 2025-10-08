import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
import Card from "./Card.jsx";
import Button from "./Button.jsx";
import CardTwo from "./CardTwo.jsx";
// import profilePic from "./assets/profile.png";
import Java from "./assets/Java.jpg";
import Python from "./assets/Python.jpg";
import C from "./assets/C.jpg";
import Cplus from "./assets/Cplus.jpg";
function App() {
  return (
    <>
      <Header />
      <Food />
      <Card />
      <Card />
      <Card />
      <Card />
      <Button />
      <CardTwo
        img={Java}
        name="java"
        para="this is that i have doing something to experiment"
      />
      <CardTwo
        img={Python}
        name="Python"
        para="this is that i have doing something to experiment"
      />
      <CardTwo
        img={C}
        name="C"
        para="this is that i have doing something to experiment"
      />
      <CardTwo
        img={Cplus}
        name="C++"
        para="this is that i have doing something to experiment"
      />
      <Footer />
    </>
  );
}

export default App;
