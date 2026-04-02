
import './MovieSkeleton.css';

const MovieSkeleton = ({ isVertical = false }) => {
  const cardCount = isVertical ? 6 : 5;
  const cardClass = isVertical ? 'skeleton-card-vertical' : 'skeleton-card';

  return (
    <div className="skeleton-row">
      
      <div className="skeleton-title"></div>

      <div className="skeleton-cards">
        {Array.from({ length: cardCount }).map((_, i) => (
          <div key={i} className={cardClass}>
            {!isVertical && (
              <>
                <div className="skeleton-card-info"></div>
                <div className="skeleton-card-rating"></div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieSkeleton;
