import { useState } from 'react';
import './App.css';

function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState('');
  const [classificacao, setClassificacao] = useState('');

  const calcularIMC = (e) => {
    e.preventDefault();

    if (!peso || !altura) return;

    const alturaMetros = parseFloat(altura);
    const pesoKg = parseFloat(peso);
    const imc = pesoKg / (alturaMetros * alturaMetros);

    setResultado(imc.toFixed(2));

    if (imc < 18.5) {
      setClassificacao('Abaixo do peso');
    } else if (imc >= 18.5 && imc < 25) {
      setClassificacao('Peso Normal');
    } else if (imc >= 25 && imc < 30) {
      setClassificacao('Sobrepeso');
    } else {
      setClassificacao('Obesidade');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'arial', maxWidth: '400px', margin: 'auto' }}>
      <h2>Calculadora IMC</h2>
      <form onSubmit={calcularIMC}>
        <div style={{ marginBottom: '1rem' }}>
          <label>Peso (Kg): </label>
          <br />
          <input 
            type='number' 
            step="0.1" 
            value={peso} 
            onChange={(e) => setPeso(e.target.value)} 
            placeholder='Ex: 75.5' 
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Altura (m): </label>
          <br />
          <input 
            type='number' 
            step="0.01" 
            value={altura} 
            onChange={(e) => setAltura(e.target.value)} 
            placeholder='Ex: 1.75' 
          />
        </div>
        <button type="submit">Calcular</button>
      </form>

      {resultado && (
        <div style={{ marginTop: '1.5rem' }}>
          <h3>Resultado: {resultado}</h3>
          <p>Classificação: <strong>{classificacao}</strong></p>
        </div>
      )}
    </div>
  );
}

export default App;
