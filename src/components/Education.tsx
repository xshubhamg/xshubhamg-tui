import { useState } from 'react';
import { EDUCATION_ITEMS, CERTIFICATION_ITEMS } from '../constants/portfolio';
import type { TimelineItem } from '../constants/portfolio';

interface TimelineRowProps {
  item: TimelineItem;
}

function TimelineRow({ item }: TimelineRowProps) {
  return (
    <li style={{ marginBottom: "1lh" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "1ch",
        }}
      >
        <strong style={{ color: "var(--lavender)" }}>{item.title}</strong>
        <span
          style={{
            color: "var(--overlay1)",
            fontSize: "0.9em",
            whiteSpace: "nowrap",
          }}
        >
          {item.period}
        </span>
      </div>
      <span style={{ color: "var(--subtext1)" }}>{item.institution}</span>
    </li>
  );
}

export default function Education() {
  const [activeTab, setActiveTab] = useState<'education' | 'certifications'>('education');

  return (
    <section id="education" className="section">
      <h2>{"\uf19d"} Education &amp; Certifications</h2>

      <div style={{ display: 'flex', gap: '2ch', marginBottom: '1.5lh', borderBottom: '1px solid var(--surface1)' }}>
        <button
          onClick={() => setActiveTab('education')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'education' ? 'var(--green)' : 'var(--overlay1)',
            borderBottom: activeTab === 'education' ? '2px solid var(--green)' : '2px solid transparent',
            padding: '0.5lh 1ch',
            cursor: 'pointer',
            fontWeight: activeTab === 'education' ? 'bold' : 'normal',
            transition: 'color 0.2s, border-color 0.2s',
            marginBottom: '-1px'
          }}
        >
          Education
        </button>
        <button
          onClick={() => setActiveTab('certifications')}
          style={{
            background: 'none',
            border: 'none',
            color: activeTab === 'certifications' ? 'var(--yellow)' : 'var(--overlay1)',
            borderBottom: activeTab === 'certifications' ? '2px solid var(--yellow)' : '2px solid transparent',
            padding: '0.5lh 1ch',
            cursor: 'pointer',
            fontWeight: activeTab === 'certifications' ? 'bold' : 'normal',
            transition: 'color 0.2s, border-color 0.2s',
            marginBottom: '-1px'
          }}
        >
          Certifications
        </button>
      </div>

      <div>
        {activeTab === 'education' && (
          <ul>
            {EDUCATION_ITEMS.map((item, idx) => (
              <TimelineRow key={idx} item={item} />
            ))}
          </ul>
        )}

        {activeTab === 'certifications' && (
          <ul>
            {CERTIFICATION_ITEMS.map((item, idx) => (
              <TimelineRow key={idx} item={item} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
