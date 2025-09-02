import logo from './logo.svg';
import './App.css';
import Main from './components/Main';
import Header from './components/Header';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <div className="App">
      {/* <Main/> */}
      <BrowserRouter>
      <Header/>
      </BrowserRouter>
     
    </div>
  );
}

export default App;
