import { useEffect, useRef, useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { useLanguage } from '../../context/languageContext.js';
import './WikiSearch.css';

function WikiSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const [trigger, setTrigger] = useState(0);
  const sentinelRef = useRef(null);
  const contentRef = useRef(null);
  const reqSeqRef = useRef(0);
  const debouncedQuery = useDebounce(query, 500);
  const { lang } = useLanguage();

  useEffect(() => {
    const raw = localStorage.getItem('wikilens:ws-history');
    if (raw) {
      try {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          const top5 = arr.slice(0, 5);
          Promise.resolve().then(() => setHistory(top5));
        }
      } catch (e) {
        const _ = e;
      }
    }
  }, []);

  const requestKey = `${lang}|${debouncedQuery}|${trigger}`;

  useEffect(() => {
    if (!debouncedQuery?.trim()) {
      Promise.resolve().then(() => {
        setResults([]);
        setOffset(0);
        setHasMore(false);
        setError(null);
      });
      return;
    }
    Promise.resolve().then(() => {
      setResults([]);
      setOffset(0);
      setHasMore(true);
      setError(null);
    });
  }, [requestKey, debouncedQuery]);

  useEffect(() => {
    const q = debouncedQuery?.trim();
    if (!q || (!hasMore && offset > 0)) return;

    const controller = new AbortController();
    const seq = (reqSeqRef.current += 1);
    const params = new URLSearchParams({
      action: 'query',
      list: 'search',
      srsearch: q,
      format: 'json',
      origin: '*',
      srlimit: '10',
      sroffset: String(offset),
    });
    const host = `${lang || 'en'}.wikipedia.org`;
    const url = `https://${host}/w/api.php?${params.toString()}`;

    Promise.resolve().then(() => {
      if (offset > 0) setLoadingMore(true);
      else setLoading(true);
      setError(null);
    });

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (reqSeqRef.current !== seq) return;
        const items = Array.isArray(data?.query?.search) ? data.query.search : [];
        Promise.resolve().then(() => {
          setResults((prev) => (offset > 0 ? [...prev, ...items] : items));
          setHasMore(items.length === 10);
          setAnimateIn(true);
          setTimeout(() => setAnimateIn(false), 180);
          if (offset === 0 && q) {
            setHistory((prev) => {
              const deduped = [q, ...prev.filter((x) => x !== q)].slice(0, 5);
              localStorage.setItem('wikilens:ws-history', JSON.stringify(deduped));
              return deduped;
            });
          }
        });
      })
      .catch((err) => {
        if (reqSeqRef.current !== seq) return;
        Promise.resolve().then(() => {
          setError(err?.message || 'Request failed');
          if (offset === 0) setResults([]);
          else setHasMore(false);
        });
      })
      .finally(() => {
        if (reqSeqRef.current !== seq) return;
        Promise.resolve().then(() => {
          if (offset > 0) setLoadingMore(false);
          else setLoading(false);
        });
      });

    return () => {
      /* do not abort to avoid dev console ERR_ABORTED; stale responses are ignored by seq */
    };
  }, [debouncedQuery, lang, offset, hasMore, trigger]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && !loading && !loadingMore && hasMore && results.length > 0) {
          setOffset((v) => v + 10);
        }
      },
      { root: contentRef.current, rootMargin: '200px', threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [loading, loadingMore, hasMore, results.length]);

  const onSearchClick = () => {
    const q = query.trim();
    if (!q) return;
    Promise.resolve().then(() => {
      setOffset(0);
      setHasMore(true);
      setResults([]);
    });
    setTrigger((t) => t + 1);
  };

  return (
    <div className="wiki-search">
      <div className="wiki-search__top">
        <div className="wiki-search__control">
          <div className="ws-input-wrap">
            <input
              className="wiki-search__input"
              type="text"
              placeholder="Search Wikipedia articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search Wikipedia articles"
              onFocus={() => setHistoryOpen(true)}
              onBlur={() => setTimeout(() => setHistoryOpen(false), 120)}
            />
            <button
              type="button"
              className="wiki-search__btn"
              disabled={loading}
              onMouseDown={(e) => e.preventDefault()}
              onClick={onSearchClick}
            >
              {loading ? 'Searching…' : 'Search'}
            </button>
            {historyOpen && history.length > 0 && (
              <div className="ws-history" role="listbox" aria-label="Recent searches">
                <div className="ws-history__head">
                  <span>Recent</span>
                  <button
                    type="button"
                    className="ws-history__clear"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setHistory([]);
                      localStorage.removeItem('wikilens:ws-history');
                      setHistoryOpen(false);
                    }}
                  >
                    Clear
                  </button>
                </div>
                <ul className="ws-history__list">
                  {history.map((term) => (
                    <li key={term}>
                      <button
                        type="button"
                        className="ws-history__item"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setQuery(term);
                          setHistoryOpen(false);
                          Promise.resolve().then(() => {
                            setOffset(0);
                            setHasMore(true);
                            setResults([]);
                          });
                          setTrigger((t) => t + 1);
                        }}
                      >
                        {term}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="wiki-search__content" ref={contentRef}>
        {error ? (
          <div className="wiki-search__state wiki-search__state--error">
            <p className="wiki-search__message">Error: {String(error)}</p>
          </div>
        ) : loading ? (
          <div className="wiki-search__state wiki-search__state--loading">
            <div className="ws-spinner" aria-label="Searching" />
          </div>
        ) : query.trim().length === 0 ? (
          <div className="wiki-search__state wiki-search__state--default">
            <p className="wiki-search__message">Type a query to start searching</p>
          </div>
        ) : Array.isArray(results) && results.length > 0 ? (
          <>
            <ul className={`wiki-search__results${animateIn ? ' ws-fade' : ''}`}>
              {results.map((item, idx) => (
                <li key={`${item?.pageid ?? 'p'}-${idx}`} className="wiki-search__result">
                  <a
                    href={item?.pageid ? `https://${lang || 'en'}.wikipedia.org/?curid=${item.pageid}` : '#'}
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
            {loadingMore && (
              <div className="ws-loadmore">
                <div className="ws-spinner small" aria-label="Loading more" />
              </div>
            )}
            <div ref={sentinelRef} className="ws-sentinel" />
            {!hasMore && results.length > 0 && (
              <div className="ws-end">No more results</div>
            )}
          </>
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
