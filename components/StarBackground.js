export default function StarBackground({ count = 100 }) {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: Math.random(),
          }}
        />
      ))}
    </div>
  );
}
