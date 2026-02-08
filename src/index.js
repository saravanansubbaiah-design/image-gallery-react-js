import React from "react";
import ReactDOM from "react-dom/client"
import "./style.css"
import one from "./assets/images/img1.jpg"
import two from "./assets/images/img2.jpg"
import three from "./assets/images/img3.jpg"
import four from "./assets/images/img4.jpg"
import five from "./assets/images/img5.jpg"
import six from "./assets/images/img6.jpg"
import seven from "./assets/images/img7.jpg"
import eight from "./assets/images/img8.jpg"
import nine from "./assets/images/img9.jpg"





const root = ReactDOM.createRoot(document.getElementById("root"))

// Navbar Componant

function Navbar() {

  return (
    <nav>
      <h1>KAKA</h1>
      <ul>
        <li>Home</li>
        <li>Products</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  )
}

// Serarch component

function Search() {
  return (
    <div className="Searchbar">
      <input className="search" type="text" placeholder="Search" />

    </div>
  )
}

// Products Components

function Products() {
  return (
    <div className="products">
      
      <div className="box">
        <img src={one}></img>
        <p>Fresh Elegance</p>

      </div>

      <div className="box">
        <img src={two}></img>
        <p>Pure Bliss</p>

      </div>

      <div className="box">
        <img src={three}></img>
        <p>Soft Romance</p>

      </div>

      <div className="box">
        <img src={four}></img>
        <p>Bold Confidence</p>

      </div>

      <div className="box">
        <img src={five}></img>
        <p>Timeless Luxury</p>

      </div>

      <div className="box">
        <img src={six}></img>
        <p>Gentle Charm</p>

      </div>

      <div className="box">
        <img src={seven}></img>
        <p>Cool Aura</p>

      </div>

       <div className="box">
        <img src={eight}></img>
        <p>Cool Aura</p>

      </div>

       <div className="box">
        <img src={nine}></img>
        <p>Modern Fresh</p>

      </div>

      

    </div>
  )

}



root.render(

  < div >
    <Navbar></Navbar>
    <Search></Search>
    <Products></Products>


  </div>
)

