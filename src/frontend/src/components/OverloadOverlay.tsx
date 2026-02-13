export default function OverloadOverlay() {
  return (
    <div className="overload-overlay">
      <div className="overload-content">
        <p className="overload-line ember-flicker">ERROR 143: TOO MUCH LOVE DETECTED</p>
        <p className="overload-line ember-flicker" style={{ animationDelay: '0.3s' }}>
          SYSTEM OVERHEATING
        </p>
        <p className="overload-line ember-flicker" style={{ animationDelay: '0.6s' }}>
          HEART CAPACITY EXCEEDED
        </p>
      </div>
    </div>
  );
}
