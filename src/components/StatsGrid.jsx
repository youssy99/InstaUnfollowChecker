export default function StatsGrid({ stats }) {
  if (!stats) return null;

  const items = [
    { label: "Followers", value: stats.followers, tone: "green" },
    { label: "Following", value: stats.following, tone: "blue" },
    { label: "Mutuals", value: stats.mutualFollows, tone: "teal" },
    { label: "Don’t follow you", value: stats.unfollowers, tone: "red" },
    { label: "Ignored", value: stats.ignored, tone: "amber" },
  ];

  return (
    <section className="card stats-card" aria-label="Account statistics">
      <h3 className="card__title">Statistics</h3>
      <div className="stats-grid">
        {items.map((item) => (
          <div key={item.label} className="stat-tile">
            <p className="stat-tile__label">{item.label}</p>
            <p className={`stat-tile__value stat-tile__value--${item.tone}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
