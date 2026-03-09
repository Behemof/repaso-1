import './App.css';
import PgPrincipal from './componentes/pgPrincipal';

function App() {
  return (
    <div className="App">
        
      <div className='mostrar'>
        <h1>Titulo</h1>
    <PgPrincipal nombre=" Elizabeht" pais="Canada" cargo="Ingeniera" 
    texto=" es una Ing de software " imagen="1"  ></PgPrincipal>
      </div>

      <div className='mostrar'>
      
    <PgPrincipal nombre=" Gabriela" pais="Suecia" cargo="Ingeniera" 
    texto=" es una Ing de Marketing " imagen="2"  ></PgPrincipal>
      </div>

      <div className='mostrar'>
      
    <PgPrincipal nombre=" Reuht" pais="Escocia" cargo="Ingeniera" 
    texto=" es una Ing de Economia a " imagen="3"  ></PgPrincipal>
      </div>

      
      
      
    </div>
  );
}

export default App;
