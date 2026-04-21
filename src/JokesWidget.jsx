import { useState, useEffect } from 'react';

const JokesWidget = () => {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchJoke = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://v2.jokeapi.dev/joke/Programming?safe-mode&type=single');
      const data = await response.json();
      if (!data.error) {
        setJoke(data.joke);
      } else {
        setJoke("No se pudo cargar un chiste en este momento.");
      }
    } catch (err) {
      setJoke("El servicio no está disponible.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div style={{ padding: '20px', border: '2px solid #646cff', borderRadius: '8px', backgroundColor: '#f9f9f9', color: '#333' }}>
      <h2 style={{ marginTop: 0, color: '#646cff' }}>Chiste de Programación (MFE 1)</h2>
      {loading ? (
        <p>Cargando chiste...</p>
      ) : (
        <blockquote>
          <p style={{ fontSize: '1.2rem', fontStyle: 'italic' }}>"{joke}"</p>
        </blockquote>
      )}
      <button 
        onClick={fetchJoke}
        style={{ padding: '10px 15px', backgroundColor: '#646cff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        Obtener Otro Chiste
      </button>
    </div>
  );
};

export default JokesWidget;
