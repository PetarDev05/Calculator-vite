import Button from "./Button.jsx";

const Keyboard = () => {
  const buttons = [
    // { bg: 2, label: "x²", type: "complex", value: "square" },
    // { bg: 2, label: "√", type: "complex", value: "sqrt" },
    // { bg: 2, label: "÷100", type: "complex", value: "by100" },
    { bg: 3, label: "7", type: "NUMBER", value: "7" },
    { bg: 3, label: "8", type: "NUMBER", value: "8" },
    { bg: 3, label: "9", type: "NUMBER", value: "9" },
    { bg: 1, label: "÷", type: "SIMPLE", value: "÷" },
    { bg: 3, label: "4", type: "NUMBER", value: "4" },
    { bg: 3, label: "5", type: "NUMBER", value: "5" },
    { bg: 3, label: "6", type: "NUMBER", value: "6" },
    { bg: 1, label: "×", type: "SIMPLE", value: "×" },
    { bg: 3, label: "1", type: "NUMBER", value: "1" },
    { bg: 3, label: "2", type: "NUMBER", value: "2" },
    { bg: 3, label: "3", type: "NUMBER", value: "3" },
    { bg: 1, label: "-", type: "SIMPLE", value: "-" },
    // { bg: 2, label: "+/-", type: "complex", value: "change" },
    { bg: 2, label: ".", type: "POINT", value: "." },
    { bg: 3, label: "0", type: "NUMBER", value: "0" },
    { bg: 1, label: "=", type: "EVALUATE", value: "=" },
    { bg: 1, label: "+", type: "SIMPLE", value: "+" },
    { bg: 2, label: "C", type: "REMOVE", value: "clear" },
    { bg: 2, label: "⌫", type: "REMOVE", value: "backspace" },
  ];

  return (
    <div className="w-full flex flex-col items-center gap-1">
      <div className="w-full flex-1/2 grid grid-cols-4 gap-1">
        {buttons.map((symbol, index) => (
          <Button key={index} symbol={symbol} />
        ))}
      </div>
    </div>
  );
};

export default Keyboard;
