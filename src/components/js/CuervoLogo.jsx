import { useEffect, useState } from "react";
import BlackLogo from "../../assets/logoDark.svg";
import WhiteLogo from "../../assets/logoLight.svg";
import { ArrowDown } from "lucide-react";
import "../css/CuervoLogo.css";

export default function CuervoLogo() {
  const [theme, setTheme] = useState(
    document.documentElement.getAttribute("data-theme") || "dark"
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      setTheme(currentTheme);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  const isDark = theme === "dark";

  return (
    <button className="svg-button" type="button">
      <img
        src={isDark ? BlackLogo : WhiteLogo}
        alt="Cuervo Logo"
        className="logo-svg"
      />
      <ArrowDown className="inner-icon" />
    </button>
  );
}
