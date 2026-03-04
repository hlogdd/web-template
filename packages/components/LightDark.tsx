import { Button } from "antd";
import { Moon, Sun } from "lucide-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ThemeContext } from "../core/Providers/ThemeProvider";

export function LightDark() {
  const { t } = useTranslation();
  const { theme, setTheme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  return (
    <Button title={t("Header.CheDoSangToi")} onClick={() => setTheme(isDark ? "light" : "dark")}>
      {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
    </Button>
  );
}
