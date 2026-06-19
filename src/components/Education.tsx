import { useState } from 'react';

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
            <li style={{ marginBottom: "1lh" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "1ch",
                }}
              >
                <strong style={{ color: "var(--lavender)" }}>MCA</strong>
                <span
                  style={{
                    color: "var(--overlay1)",
                    fontSize: "0.9em",
                    whiteSpace: "nowrap",
                  }}
                >
                  2024 – Present
                </span>
              </div>
              <span style={{ color: "var(--subtext1)" }}>IGNOU</span>
            </li>
            <li style={{ marginBottom: "1lh" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "1ch",
                }}
              >
                <strong style={{ color: "var(--lavender)" }}>
                  B.Sc. Physical Science
                </strong>
                <span
                  style={{
                    color: "var(--overlay1)",
                    fontSize: "0.9em",
                    whiteSpace: "nowrap",
                  }}
                >
                  2020 – 2023
                </span>
              </div>
              <span style={{ color: "var(--subtext1)" }}>
                Delhi University (CGPA: 8.1)
              </span>
            </li>
          </ul>
        )}

        {activeTab === 'certifications' && (
          <ul>
            <li style={{ marginBottom: "1lh" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "1ch",
                }}
              >
                <strong style={{ color: "var(--lavender)" }}>
                  Google AI Essentials
                </strong>
                <span
                  style={{
                    color: "var(--overlay1)",
                    fontSize: "0.9em",
                    whiteSpace: "nowrap",
                  }}
                >
                  2026
                </span>
              </div>
              <span style={{ color: "var(--subtext1)" }}>Google</span>
            </li>
            <li style={{ marginBottom: "1lh" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "1ch",
                }}
              >
                <strong style={{ color: "var(--lavender)" }}>
                  Google Prompting Essentials
                </strong>
                <span
                  style={{
                    color: "var(--overlay1)",
                    fontSize: "0.9em",
                    whiteSpace: "nowrap",
                  }}
                >
                  2026
                </span>
              </div>
              <span style={{ color: "var(--subtext1)" }}>Google</span>
            </li>
          </ul>
        )}
      </div>
    </section>
  );
}
