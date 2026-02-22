import { useEffect, useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { useLanguage } from '../../context/languageContext.js';
import './WikiSearch.css';

function WikiSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const debouncedQuery = useDebounce(query, 400);
  const { lang } = useLanguage();

  useEffect(() => {
    const q = debouncedQuery?.trim();
    if (!q) {
      return;
    }

    const controller = new AbortController();
    const params = new URLSearchParams({
      action: 'query',
      list: 'search',
      srsearch: q,
      format: 'json',
      origin: '*',
      srlimit: '10',
    });
    const host = `${lang || 'en'}.wikipedia.org`;
    const url = `https://${host}/w/api.php?${params.toString()}`;

    Promise.resolve().then(() => {
      setLoading(true);
      setError(null);
    });

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const items = data?.query?.search ?? [];
        setResults(Array.isArray(items) ? items : []);
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        setError(err?.message || 'Request failed');
        setResults([]);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [debouncedQuery, lang]);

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
                <a
                  href={item?.pageid ? `https://en.wikipedia.org/?curid=${item.pageid}` : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wiki-search__link"
                >
                  <h4 className="wiki-search__title">{item?.title ?? 'Title'}</h4>
                </a>
                <p
                  className="wiki-search__snippet"
                  dangerouslySetInnerHTML={{ __html: item?.snippet ?? '' }}
                />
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
