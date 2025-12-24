import { LuSunMedium } from "react-icons/lu";
import { GoMoon } from "react-icons/go";
import useContextHook from "../hooks/useContextHook.jsx";

const ThemeToggler = () => {
  const { toggleTheme, theme } = useContextHook();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 text-2xl sm:text-3xl bg-(--toggler-bg-light) dark:bg-(--toggler-bg-dark) rounded-full text-(--text) dark:text-(--white) shadow-[0_0_5px_var(--text)] dark:shadow-[0_0_5px_var(--white)] cursor-pointer"
    >
      {theme === "light" ? <GoMoon /> : <LuSunMedium />}
    </button>
  );
};

export default ThemeToggler;
