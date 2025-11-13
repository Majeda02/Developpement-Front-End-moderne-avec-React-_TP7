import React, { useState } from 'react';

function Form() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) setError('Le champ ne peut pas être vide.');
    else setError('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Votre nom"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Envoyer</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}

export default Form;
