import logo from './logo.svg';
import './App.css';
import Saludo from './components/Saludo';
import FotoPerfil from './components/FotoPerfil';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
      <Saludo  nombre="Marlon" />
      <FotoPerfil 
        url={"https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Quercus_robur.jpg/250px-Quercus_robur.jpg"} 
        width={100}
      />
    </div>
  );
}

export default App;
