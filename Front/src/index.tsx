import ReactDOM from 'react-dom/client'
import App from './App.js'
import "./styles/imports.sass"
import { BrowserRouter } from 'react-router-dom'
import axios from 'axios';
axios.defaults.withCredentials = true;
axios.defaults.headers.common["X-Locale"] = navigator.language;

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <BrowserRouter>
    <App />
  </BrowserRouter >
)
