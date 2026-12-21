import React from "react";
import ReactDOM from "react-dom/client";

const parent = React.createElement(
    "div",
    {id: "parent"},
    [
        React.createElement(
        "div",
        {id: "child"},
        [
            React.createElement("h1", {}, "I'm H1"),
            React.createElement("h2", {}, "I'm H2")
        ]
        ),
        React.createElement(
        "div",
        {id: "child2"},
        [
            React.createElement("h1", {}, "I'm H1"),
            React.createElement("h2", {}, "I'm H2")
        ]
    )]
)

//const heading = React.createElement("h1", { id: "heading" }, "Hello world from React!");
const root = ReactDOM.createRoot(document.getElementById("root"));
console.log(parent);
root.render(parent);

/**
 * <div id="parent">
 *  <div id="child">
 *      <h1> I'm H1</h1>
 *  </div>
 * </div>
 */