import ThemeToggler from "./ThemeToggler.jsx";
import Logo from "./Logo.jsx";

const Header = () => {
  return (
    <div className="fixed top-0 left-0 right-0 w-full flex flex-row items-center justify-between p-5">
      <Logo />
      <ThemeToggler />
    </div>
  );
};

export default Header;