import React, { useState } from 'react';

function FilterList({ data, render }) {
  const [query, setQuery] = useState('');

  const filtered = data.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Filtrer..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {render(filtered)}
    </div>
  );
}

export default FilterList;
