import React from 'react';

const Card = ({ item, onClick, disabled }) => {
    return (
        <div
            className="card-container"
            onClick={!disabled ? onClick : undefined}
            style={{
                cursor: disabled ? 'default' : 'pointer',
                opacity: disabled ? 0.7 : 1,
                pointerEvents: disabled ? 'none' : 'auto',
            }}
        >
            <div className="card-image-wrapper">
                <img src={`https://ultimateframedata.com/characterart/dark/${item.image}.webp`} alt={item.name} className="card-image" />
            </div>
            <h3 className="card-title">{item.name}</h3>
            <style>{`
        .card-container {
          background: var(--color-card-bg);
          border-radius: 16px;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          box-shadow: 0 4px 6px rgba(0,0,0,0.2);
          max-width: 300px;
          margin: 0 auto;
          text-align: left;
        }

        .card-container:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--color-primary);
        }

        .card-image-wrapper {
          width: 100%;
          aspect-ratio: 1; /* Square images looks nice */
          overflow: hidden;
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        .card-container:hover .card-image {
          transform: scale(1.1);
        }

        .card-title {
          padding: 1rem 1.5rem;
          margin: 0;
          font-size: 1.25rem;
          font-weight: 600;
        }
      `}</style>
        </div>
    );
};

export default Card;
