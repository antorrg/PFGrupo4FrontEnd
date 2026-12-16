import { Switch } from "@nextui-org/react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useState, useEffect } from "react";

const DarkModeButton = () => {
  const [isSelected, setIsSelected] = useState(false);

  const handleToggle = (nextValue) => {
    setIsSelected(nextValue);
    if (nextValue) {
      localStorage.theme = "dark";
      document.documentElement.classList.add("dark");
    } else {
      localStorage.theme = "light";
      document.documentElement.classList.remove("dark");
    }
  };

  useEffect(() => {
    setIsSelected(localStorage.theme === "dark");
  }, []);

  return (
    <Switch
      isSelected={isSelected}
      className="cursor-pointer"
      onValueChange={handleToggle}
      size="sm"
      color="primary"
      startContent={<SunIcon />}
      endContent={<MoonIcon />}
    />
  );
};

export default DarkModeButton;
