import React from 'react';
import Card from './Card';

const ComparisonView = ({ pair, onChoose }) => {
  const [left, right] = pair;

  return (
    <div className="comparison-container">
      <h1>Which is stronger?</h1>

      <div className="versus-layout">
        <div className="card-wrapper">
          <Card item={left} onClick={() => onChoose(-1)} />
        </div>

        <div className="or-divider">OR</div>

        <div className="card-wrapper">
          <Card item={right} onClick={() => onChoose(1)} />
        </div>
      </div>

      <style>{`
        .comparison-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
        }
        
        .subtitle {
            margin-bottom: 3rem;
            opacity: 0.7;
        }

        .versus-layout {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
          width: 100%;
        }

        @media (min-width: 768px) {
          .versus-layout {
            flex-direction: row;
            justify-content: center;
            gap: 4rem;
          }
        }

        .card-wrapper {
          width: 100%;
          max-width: 350px;
          animation: fadeIn 0.5s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; scale: 0.9; }
            to { opacity: 1; scale: 1; }
        }

        .or-divider {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--color-primary);
          background: var(--color-bg);
          padding: 1rem;
          border-radius: 50%;
          z-index: 10;
        }
      `}</style>
    </div>
  );
};

export default ComparisonView;
