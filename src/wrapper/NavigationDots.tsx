import { useTranslation } from "react-i18next";

interface NavigationDotsProps {
  active: any;
}

const NavigationDots = ({ active }: NavigationDotsProps) => {
  const { t }: any = useTranslation();

  const menu = t("translation")?.menu;

  return (
    <div className="app__navigation">
      {menu?.map((item: string, index: number) => (
        <a
          href={`#${item}`}
          key={item + index}
          className="app__navigation-dot"
          style={active === item ? { backgroundColor: "#313BAC" } : {}}
        />
      ))}
    </div>
  );
};

export default NavigationDots;
