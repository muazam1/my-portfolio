// React Imports
import React from "react";
// Custom
import NavigationDots from "./NavigationDots";
import SocialMedia from "./SocialMedia";

const AppWrap = (
  Component: React.ComponentType<any>,
  idName: string,
  classNames?: string
) =>
  function HOC() {
    return (
      <div id={idName} className={`app__container ${classNames}`}>
        <SocialMedia />
        <div className="app__wrapper app__flex">
          <Component />
        </div>
        <NavigationDots active={idName} />
      </div>
    );
  };

export default AppWrap;
