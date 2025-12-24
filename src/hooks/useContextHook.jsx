import { useContext } from "react";
import { Context } from "../context/Context.jsx";

const useContextHook = () => {
  const context = useContext(Context);

  if (!context) {
    return;
  }

  return context;
};

export default useContextHook;
