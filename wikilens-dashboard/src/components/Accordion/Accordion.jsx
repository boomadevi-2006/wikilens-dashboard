import { useState } from 'react';
import faqData from './faqData.js';
import './Accordion.css';

function Accordion() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId((curr) => (curr === id ? null : id));
  };

  return (
    <div className="accordion" role="list">
      {faqData.map((item) => {
        const active = openId === item.id;
        return (
          <div
            key={item.id}
            className={`acc-item${active ? ' active' : ''}`}
            role="listitem"
          >
            <button
              type="button"
              className="acc-header"
              aria-expanded={active}
              aria-controls={`${item.id}-panel`}
              onClick={() => toggle(item.id)}
            >
              <h4 className="acc-title">{item.question}</h4>
              <span className="acc-arrow" aria-hidden="true">▾</span>
            </button>
            <div id={`${item.id}-panel`} className="acc-panel">
              <div className="acc-panel-inner">
                <p className="acc-text">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
export { Accordion };
