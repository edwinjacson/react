// import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Footer from "./Components/footer.js"
import Header from "./Components/Header.js";
import Title from "./Components/Title.js";
import Body from "./Components/Body.js"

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

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
