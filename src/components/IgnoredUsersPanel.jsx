export default function IgnoredUsersPanel({
  ignoredUsers,
  onUnignore,
  onClearAll,
  onExport,
  onImport,
}) {
  const usersList = Array.from(ignoredUsers).sort();

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      onImport(file);
    }
    event.target.value = "";
  };

  return (
    <section className="card ignored-card" aria-label="Ignored users">
      <div className="card__header">
        <h3 className="card__title card__title--light">
          Ignored users ({ignoredUsers.size})
        </h3>
        <div className="button-group">
          {ignoredUsers.size > 0 && (
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={onExport}
            >
              Export JSON
            </button>
          )}
          <label className="btn btn--success btn--sm">
            Import JSON
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              hidden
            />
          </label>
          {ignoredUsers.size > 0 && (
            <button
              type="button"
              className="btn btn--danger btn--sm"
              onClick={onClearAll}
            >
              Delete all
            </button>
          )}
        </div>
      </div>

      {usersList.length > 0 && (
        <div className="ignored-chips">
          {usersList.map((username) => (
            <div key={username} className="chip">
              <span>@{username}</span>
              <button
                type="button"
                className="chip__restore"
                onClick={() => onUnignore(username)}
                aria-label={`Restore @${username}`}
                title={`Restore @${username}`}
              >
                ↺
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
