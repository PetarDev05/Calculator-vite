import useContextHook from "../hooks/useContextHook.jsx";

const Button = ({ symbol }) => {
  const { dispatch } = useContextHook();
  return (
    <button
      className={`w-full ${
        symbol.bg === 1
          ? "bg-(--primary) dark:bg-(--operations) hover:bg-(--primary)/70 dark:hover:bg-(--operations)/70"
          : symbol.bg === 2
          ? "bg-(--other-operations-light) dark:bg-(--other-operations-dark) hover:bg-(--other-operations-light)/70 dark:hover:bg-(--other-operations-dark)/70"
          : "bg-(--numbers-light) dark:bg-(--numbers-dark) hover:bg-(--numbers-light)/70 dark:hover:bg-(--numbers-dark)/70"
      } py-4 text-2xl ${
        symbol.value === "clear" || symbol.value === "backspace"
          ? "col-span-2"
          : ""
      } rounded-lg text-(--text) dark:text-(--white) cursor-pointer`}
      onClick={() => dispatch({ type: symbol.type, payload: symbol.value })}
    >
      {symbol.label}
    </button>
  );
};

export default Button;
