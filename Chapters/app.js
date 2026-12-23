import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import foodFireLogo from "./public/Images/foodFireLogo.png";
import { IMG_CDN_URL } from "./public/Common/constants";

const name = "EdwinJacson Jacob";

//const heading = React.createElement("h1", { id: "heading" }, "Hello world from React!");
const JsxHeading = () => (
    <>
        <h1 className="jack">Heading from JSX</h1>
        <h2>heading 2 test</h2>
    </>
);

function Greeting(){
    return (<>
                <JsxHeading/>
                <h1>Hello Edwin greetings!!!</h1>
           </>)
}
const root = ReactDOM.createRoot(document.getElementById("root"));

console.log(<Greeting/>);
//root.render(<Greeting/>);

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

root.render(<Header/>);
