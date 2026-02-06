
const ResultsView = ({ items, onRestart }) => {
  return (
    <div className="results-container">
      <h1>Ranking Complete! 🎉</h1>
      <div className="results-grid">
        {items.map((item, index) => (
          <div key={item.id} className="result-item" style={{ animationDelay: `${index * 100}ms` }}>
            <span className="rank-number">#{index + 1}</span>
            <img src={item.image} alt={item.title} className="result-image" />
            <span className="result-title">{item.title}</span>
          </div>
        ))}
      </div>
      <button onClick={onRestart} className="restart-btn">
        Start Over
      </button>
    </div >
  );
};

export default ResultsView;
