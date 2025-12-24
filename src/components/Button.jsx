const Button = ({ symbol }) => {
  return (
    <button
      className={`w-full ${
        symbol.bg === 1
          ? "bg-(--primary) dark:bg-(--operations)"
          : symbol.bg === 2
          ? "bg-(--other-operations-light) dark:bg-(--other-operations-dark)"
          : "bg-(--numbers-light) dark:bg-(--numbers-dark)"
      } py-4 text-2xl  rounded-lg text-(--text) dark:text-(--white)`}
    >
      {symbol.label}
    </button>
  );
};

export default Button;
