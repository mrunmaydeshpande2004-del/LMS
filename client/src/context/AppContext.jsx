import { createContext } from "react";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  // declare value before return
  const value = {
    // you can put your context state or functions here
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};
