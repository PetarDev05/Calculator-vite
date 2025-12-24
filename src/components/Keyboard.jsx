import Button from "./Button.jsx";

const Keyboard = () => {
  const buttons = [
    { bg: 2, label: "x²", type: "complex", value: "square" },
    { bg: 2, label: "√", type: "complex", value: "sqrt" },
    { bg: 2, label: "÷100", type: "complex", value: "by100" },
    { bg: 1, label: "÷", type: "simple", value: "÷" },
    { bg: 3, label: "7", type: "number", value: 7 },
    { bg: 3, label: "8", type: "number", value: 8 },
    { bg: 3, label: "9", type: "number", value: 9 },
    { bg: 1, label: "×", type: "simple", value: "×" },
    { bg: 3, label: "4", type: "number", value: 4 },
    { bg: 3, label: "5", type: "number", value: 5 },
    { bg: 3, label: "6", type: "number", value: 6 },
    { bg: 1, label: "-", type: "simple", value: "-" },
    { bg: 3, label: "1", type: "number", value: 1 },
    { bg: 3, label: "2", type: "number", value: 2 },
    { bg: 3, label: "3", type: "number", value: 3 },
    { bg: 1, label: "+", type: "simple", value: "+" },
    { bg: 2, label: "+/-", type: "complex", value: "change" },
    { bg: 3, label: "0", type: "number", value: 0 },
    { bg: 2, label: ".", type: "point", value: "point" },
    { bg: 1, label: "=", type: "equals", value: "equals" },
  ];

  const removeButtons = [
    { bg: 2, label: "C", type: "removing", value: "clear" },
    { bg: 2, label: "⌫", type: "removing", value: "backspace" },
  ];

  return (
    <div className="w-full flex flex-col items-center gap-1">
      <div className="w-full flex-1/2 grid grid-cols-4 gap-1">
        {buttons.map((symbol, index) => (
          <Button key={index} symbol={symbol} />
        ))}
      </div>
      <div className="w-full flex flex-row items-center gap-1">
        {removeButtons.map((symbol, index) => (
          <Button key={index} symbol={symbol} />
        ))}
      </div>
    </div>
  );
};

export default Keyboard;
