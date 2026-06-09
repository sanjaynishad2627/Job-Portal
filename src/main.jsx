// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { Toaster } from './components/ui/sonner'
// import {Provider}  from 'react-redux'
// import store from './redux/store'



// createRoot(document.getElementById('root')).render(
//   <StrictMode>
// <Provider store={store}>
//   <App />
// </Provider>
//     <Toaster/>
//   </StrictMode>,
// )

import React from "react";
import { Toaster } from './components/ui/sonner'
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Provider } from "react-redux";
import { store, persistor } from "./redux/store";

import { PersistGate } from "redux-persist/integration/react";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
     
     <>
      <App />
        <Toaster />
     </>
    </PersistGate>
  
  </Provider>
);
