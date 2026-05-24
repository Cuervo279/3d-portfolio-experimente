import { useEffect, useState } from "react";
import { 
  MoonFilled,
  SunFilled,
} from '@ant-design/icons';

function ThemeToggle() {
  const [isMoon, setIsMoon] = useState(true);
  const [rotating, setRotating] = useState(false);

  const toggleIcon = () => {
    setRotating(true);

    const newTheme = isMoon ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    setIsMoon(!isMoon);

    setTimeout(() => setRotating(false), 500);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
      document.documentElement.setAttribute("data-theme", savedTheme);
      setIsMoon(savedTheme === "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      setIsMoon(true);
    }
  }, []);

  return (
    <div
      className={`navbar-theme-icon ${rotating ? "rotating" : ""}`}
      onClick={toggleIcon}
      style={{ color: "var(--primary-icon)" }}
    >
      {isMoon ? <MoonFilled  style={{ color:  "var(--primary-icon)" }}/> : <SunFilled style={{ color: " var(--primary-icon)" }}/>}
    </div>
  );
}

export default ThemeToggle;
