import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css";
import App from "./App.jsx";

function Main() {
  useEffect(() => {
    document.documentElement.lang = store.getState().language.current;
    const unsubscribe = store.subscribe(() => {
      document.documentElement.lang = store.getState().language.current;
    });
    return unsubscribe;
  }, []);

  return (
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>
  );
}

createRoot(document.getElementById("root")).render(<Main />);
