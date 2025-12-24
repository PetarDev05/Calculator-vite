import { GiDividedSquare } from "react-icons/gi";

const Logo = () => {
  return (
    <div className="flex flex-row items-center justify-between gap-3 sm:gap-5">
      <GiDividedSquare className="text-3xl sm:text-4xl text-(--primary)" />
      <span className="text-3xl sm:text-4xl text-(--text) dark:text-(--white) font-semibold">Digit</span>
    </div>
  )
}

export default Logo
