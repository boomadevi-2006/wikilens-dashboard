import { useState } from 'react';
import './WikiSearch.css';

function WikiSearch() {
  const [query, setQuery] = useState('');
  const [results] = useState([]);
  const [loading] = useState(false);
  const [error] = useState(null);

  return (
    <div className="wiki-search">
      <div className="wiki-search__control">
        <input
          className="wiki-search__input"
          type="text"
          placeholder="Search Wikipedia articles..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search Wikipedia articles"
        />
      </div>

      <div className="wiki-search__content">
        {error ? (
          <div className="wiki-search__state wiki-search__state--error">
            <p className="wiki-search__message">Error: {String(error)}</p>
          </div>
        ) : loading ? (
          <div className="wiki-search__state wiki-search__state--loading">
            <p className="wiki-search__message">Loading…</p>
          </div>
        ) : query.trim().length === 0 ? (
          <div className="wiki-search__state wiki-search__state--default">
            <p className="wiki-search__message">Type a query to start searching</p>
          </div>
        ) : Array.isArray(results) && results.length > 0 ? (
          <ul className="wiki-search__results">
            {results.map((item, idx) => (
              <li key={item?.pageid ?? idx} className="wiki-search__result">
                <h4 className="wiki-search__title">{item?.title ?? 'Title'}</h4>
                <p className="wiki-search__snippet">{item?.snippet ?? 'Summary'}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="wiki-search__state wiki-search__state--empty">
            <p className="wiki-search__message">No results found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default WikiSearch;
export { WikiSearch };
