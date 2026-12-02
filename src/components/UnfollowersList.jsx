import { useMemo, useState } from "react";

function formatFollowDate(timestamp) {
  if (!timestamp) return null;
  const date = new Date(timestamp * 1000);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function UnfollowersList({
  unfollowers,
  onIgnoreUser,
  onIgnoreAll,
  onExportText,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("alpha-asc");

  const filteredAndSorted = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = query
      ? unfollowers.filter((u) => u.username.toLowerCase().includes(query))
      : [...unfollowers];

    filtered.sort((a, b) => {
      if (sortBy === "alpha-desc") {
        return b.username.toLowerCase().localeCompare(a.username.toLowerCase());
      }
      if (sortBy === "date-desc") {
        return (b.timestamp ?? 0) - (a.timestamp ?? 0);
      }
      if (sortBy === "date-asc") {
        return (a.timestamp ?? Number.MAX_SAFE_INTEGER) -
          (b.timestamp ?? Number.MAX_SAFE_INTEGER);
      }
      return a.username.toLowerCase().localeCompare(b.username.toLowerCase());
    });

    return filtered;
  }, [unfollowers, searchQuery, sortBy]);

  if (unfollowers.length === 0) return null;

  return (
    <section className="card unfollowers-card" aria-label="Unfollowers list">
      <div className="card__header">
        <h3 className="card__title">
          Don’t follow you ({unfollowers.length})
        </h3>
        <div className="button-group">
          <button
            type="button"
            className="btn btn--warning"
            onClick={onIgnoreAll}
          >
            Ignore all
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={onExportText}
          >
            Export .txt
          </button>
        </div>
      </div>

      <div className="list-controls">
        <input
          type="search"
          className="search-input"
          placeholder="Search @username..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Filter unfollowers by username"
        />
        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort unfollowers"
        >
          <option value="alpha-asc">Username (A → Z)</option>
          <option value="alpha-desc">Username (Z → A)</option>
          <option value="date-desc">Followed (Newest first)</option>
          <option value="date-asc">Followed (Oldest first)</option>
        </select>
      </div>

      <div className="unfollowers-scroll">
        {filteredAndSorted.length === 0 ? (
          <p className="empty-filter">No users match "{searchQuery}".</p>
        ) : (
          <ul className="unfollowers-list">
            {filteredAndSorted.map((user) => {
              const followedDate = formatFollowDate(user.timestamp);
              return (
                <li key={user.username} className="unfollowers-item">
                  <div className="unfollowers-item__info">
                    <a
                      href={`https://instagram.com/${encodeURIComponent(user.username)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="unfollowers-item__link"
                    >
                      @{user.username}
                    </a>
                    {followedDate && (
                      <span className="unfollowers-item__date">
                        Followed {followedDate}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn--warning btn--sm"
                    onClick={() => onIgnoreUser(user.username)}
                    title={`Ignore @${user.username}`}
                  >
                    Ignore
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
