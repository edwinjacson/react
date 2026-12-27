import foodFireLogo from "../public/Images/foodFireLogo.png";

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
            <img src={foodFireLogo} alt="User Icon" />
        </div>
      </header>
    </>
  );
};

export default Header;