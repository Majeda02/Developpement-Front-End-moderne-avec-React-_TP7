import React from 'react';
import FilterList from './FilterList';
import Form from './Form';

function App() {
  const names = ['Majeda', 'Rania', 'Hind', 'Amina'];

  return (
    <div>
       {/* <h1>Exercice Render Props</h1>
      <FilterList
        data={names}
        render={(list) => (
          <ul>
            {list.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        )}
      />  */}
      
      <h1>Test du Formulaire</h1>
      <Form />
    </div>
  );
}

export default App;
