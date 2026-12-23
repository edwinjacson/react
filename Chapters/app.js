import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import foodFireLogo from "./public/Images/foodFireLogo.png";
import { IMG_CDN_URL } from "./public/Common/constants";
import { restaurantList } from "./public/Common/data";

/* My Food App structure will look like this, 
            1) Header
                - Logo
                - Nav Items(right side)
                - Cart
            2) Body
                - Search bar
                - Restaurants List
                    - Restaurant card
                        - Image
                        - Name
                        - Rating
            3) Footer
                - Links
                - Copyrights
       
*/

console.log("greetings");

const AppLayout = () => (
    <>
        <Title/>
        <Header/>
        <Body/>
        <Footer/>
    </>
)

const Title = () => (
    <a href="/">
        <img className="logo" src={foodFireLogo} alt="Food Fire Logo"/>
    </a>
)

const Header = () => {
  return (
    <>
      <header className="header">
        <div className="left">
          <img src={foodFireLogo} alt="Logo" />
        </div>
        <div className="center">
          <input
            className="input"
            type="text"
            placeholder="Search anything you want..."
          />
          <button type="submit">
            <i className="fa fa-search"></i>
          </button>
        </div>
        <div className="right">
          {name} <img src={foodFireLogo} alt="User Icon" />
        </div>
      </header>
    </>
  );
};

const Body = () => {
    return (
        <div className="restuarant-list">
            {
                restaurantList.map(restaurant => {
                    return <RestaurantCard key={restaurant.data.id} {...restaurant.data}/>;
                })
            }
        </div>
    )
}

const RestaurantCard = ({
  cloudinaryImageId,
  name,
  cuisines,
  area,
  lastMileTravelString,
  costForTwoString,
  avgRating,
}) => {
    return (
        <div className="card">
             <img src={IMG_CDN_URL + cloudinaryImageId} />
            <h2>{name}</h2>
            <h4>{cuisines.join(", ")}</h4>
            <h4>{area}</h4>
            <span>
                <h4>
                <i className="fa-solid fa-star"></i>
                {avgRating}
                </h4>
                <h4>{lastMileTravelString}</h4>
                <h4>{costForTwoString}</h4>
            </span>
        </div>
    )
};

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <div className="footer">
      Created By
      <i className="fa-solid fa-heart"></i>
      <a href="https://www.linkedin.com/in/edwinjacson-jacob-1552072b/" target="_blank">
        EdwinJacson Jacob
      </a>
      <i className="fa-solid fa-copyright"></i>
      {year}
      <strong>
        Food<span>Fire</span>
      </strong>
    </div>
  );
};
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
