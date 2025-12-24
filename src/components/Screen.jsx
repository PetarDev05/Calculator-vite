import useContextHook from "../hooks/useContextHook.jsx";

const ScreenWide = () => {
  const { accumulator, operator, input } = useContextHook();

  return (
    <div className="w-full h-30 p-3 text-5xl font-semibold text-(--text) dark:text-(--white) bg-(--screen-bg-light) dark:bg-(--screen-bg-dark) flex flex-row items-center overflow-hidden justify-end rounded-lg">
      {accumulator || accumulator === 0 ? `${accumulator}` : ""}
      {operator ? `${operator}` : ""}
      {input ? `${input}` : operator ? "" : (accumulator || accumulator === 0) ? "" : "0"}
    </div>
  );
};

export default ScreenWide;
