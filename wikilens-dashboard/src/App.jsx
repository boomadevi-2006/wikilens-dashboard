import WikiSearch from './components/WikiSearch/WikiSearch.jsx';
import Accordion from './components/Accordion/Accordion.jsx';
import LanguageDropdown from './components/LanguageDropdown/LanguageDropdown.jsx';
import RealTimeCounter from './components/RealTimeCounter/RealTimeCounter.jsx';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="title">WikiLens</h1>
        <p className="subtitle">Multi-Widget React Dashboard</p>
      </header>
      <main className="dashboard">
        <div className="grid">
          <section className="card">
            <h2>Wikipedia Search</h2>
            <WikiSearch />
          </section>
          <section className="card">
            <h2>Accordion FAQ</h2>
            <Accordion />
          </section>
          <section className="card">
            <h2>Language Dropdown</h2>
            <LanguageDropdown />
          </section>
          <section className="card">
            <h2>Real-Time Counter</h2>
            <RealTimeCounter />
          </section>
        </div>
      </main>
      <footer className="footer">
        <p>© 2026 WikiLens</p>
      </footer>
    </div>
  );
}

export default App;
