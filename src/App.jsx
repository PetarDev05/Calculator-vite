import Header from "./components/Header.jsx";
import Calculator from "./pages/Calculator.jsx";

const App = () => {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-(--bg-light) dark:bg-(--bg-dark) pt-15">
      <Header />
      <Calculator />
    </div>
  );
};

export default App;
