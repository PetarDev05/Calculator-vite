
import Screen from "../components/Screen.jsx";
import Keyboard from "../components/Keyboard.jsx";

const Calculator = () => {
  return (
    <div className="min-[360px]:max-w-90  w-full p-1.5 flex flex-col items-center gap-1 transition-all duration-500 rounded-xl">
      <Screen />
      <Keyboard />
    </div>
  );
};

export default Calculator;
