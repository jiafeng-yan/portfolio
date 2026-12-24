import './ScrollGutters.css';

const GUTTER_ARROW_INDICES = [0, 1, 2, 3, 4, 5];

export function ScrollGutters({ direction }: { direction?: 'up' | 'down' }) {
  return (
    <div className="scroll-gutters" data-direction={direction} aria-hidden="true">
      {(['left', 'right'] as const).map((side) => (
        <div
          key={side}
          className={`scroll-gutter scroll-gutter--${side}`}
        >
          <span className="scroll-gutter-label">移至外侧滚动</span>
          <div className="scroll-gutter-arrows">
            {GUTTER_ARROW_INDICES.map((index) => (
              <svg
                key={index}
                width="18"
                height="10"
                viewBox="0 0 18 10"
                fill="none"
                className="scroll-gutter-arrow"
                style={{ '--arrow-idx': index } as React.CSSProperties}
              >
                <path
                  d="M2.5 2L9 8L15.5 2"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
