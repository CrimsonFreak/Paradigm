import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import "./styles/imports.sass"
import { BrowserRouter } from 'react-router-dom'
import axios from 'axios';
axios.defaults.withCredentials = true;
axios.defaults.headers.common["X-Locale"] = navigator.language;

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter >
)
