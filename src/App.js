import React, { useState } from 'react';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');
  const [encryptedText, setEncryptedText] = useState('');
  const [decryptedText, setDecryptedText] = useState('');
  const [loading, setLoading] = useState(false);

  const API_BASE = 'http://localhost:3001';

  const handleEncrypt = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/encrypt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mensaje: inputText }),
      });

      const data = await response.json();
      setEncryptedText(data['mensaje-cifrado']);
      setDecryptedText('');
    } catch (error) {
      console.error('Error al encriptar:', error);
      alert('Error al encriptar el mensaje');
    }
    setLoading(false);
  };

  const handleDecrypt = async () => {
    if (!encryptedText.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/decrypt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mensaje: encryptedText }),
      });

      const data = await response.json();
      setDecryptedText(data['mensaje-decifrado']);
    } catch (error) {
      console.error('Error al desencriptar:', error);
      alert('Error al desencriptar el mensaje');
    }
    setLoading(false);
  };

  const handleDecryptCustom = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/decrypt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mensaje: inputText }),
      });

      const data = await response.json();
      setDecryptedText(data['mensaje-decifrado']);
      setEncryptedText(inputText);
    } catch (error) {
      console.error('Error al desencriptar:', error);
      alert('Error al desencriptar el mensaje');
    }
    setLoading(false);
  };

  const clearAll = () => {
    setInputText('');
    setEncryptedText('');
    setDecryptedText('');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Encriptador AES-256-CBC</h1>
        
        <div className="container">
          <div className="input-section">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Escribe tu mensaje aquí..."
              rows="4"
              cols="50"
            />
            <div className="button-group">
              <button onClick={handleEncrypt} disabled={loading || !inputText.trim()}>
                Encriptar
              </button>
              <button onClick={handleDecryptCustom} disabled={loading || !inputText.trim()}>
                Desencriptar
              </button>
              <button onClick={clearAll} disabled={loading}>
                Limpiar
              </button>
            </div>
          </div>

          <div className="result-section">
            <div className="result-box">
              <h3>Texto Encriptado:</h3>
              <div className="result-text">{encryptedText || '---'}</div>
              {encryptedText && (
                <button onClick={handleDecrypt} disabled={loading}>
                  Desencriptar este texto
                </button>
              )}
            </div>

            <div className="result-box">
              <h3>Texto Desencriptado:</h3>
              <div className="result-text">{decryptedText || '---'}</div>
            </div>
          </div>
        </div>

        {loading && <div className="loading">Procesando...</div>}
      </header>
    </div>
  );
}

export default App;