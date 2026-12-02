import { useState, useCallback } from "react";

const STORAGE_KEY = "instagram_ignored_users";

function loadInitialIgnoredUsers() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return new Set();
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return new Set();

    return new Set(
      parsed
        .filter((item) => typeof item === "string")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean)
    );
  } catch {
    return new Set();
  }
}

function persistIgnoredUsers(usersSet) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(usersSet)));
  } catch (err) {
    console.error("Error saving ignored users:", err);
  }
}

/**
 * Manage ignored Instagram usernames with localStorage persistence and JSON import/export.
 */
export function useIgnoredUsers() {
  const [ignoredUsers, setIgnoredUsers] = useState(loadInitialIgnoredUsers);

  const updateSet = useCallback((updater) => {
    setIgnoredUsers((prev) => {
      const next = updater(prev);
      persistIgnoredUsers(next);
      return next;
    });
  }, []);

  const ignoreUser = useCallback(
    (username) => {
      const normalized = username?.trim().toLowerCase();
      if (!normalized) return;
      updateSet((prev) => {
        const next = new Set(prev);
        next.add(normalized);
        return next;
      });
    },
    [updateSet]
  );

  const ignoreMany = useCallback(
    (usernames) => {
      updateSet((prev) => {
        const next = new Set(prev);
        for (const username of usernames) {
          const normalized = username?.trim().toLowerCase();
          if (normalized) next.add(normalized);
        }
        return next;
      });
    },
    [updateSet]
  );

  const unignoreUser = useCallback(
    (username) => {
      const normalized = username?.trim().toLowerCase();
      if (!normalized) return;
      updateSet((prev) => {
        const next = new Set(prev);
        next.delete(normalized);
        return next;
      });
    },
    [updateSet]
  );

  const clearAllIgnored = useCallback(() => {
    setIgnoredUsers(new Set());
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.error("Error clearing ignored users:", err);
    }
  }, []);

  const exportIgnoredList = useCallback(() => {
    const data = JSON.stringify(Array.from(ignoredUsers).sort(), null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ignored_users.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [ignoredUsers]);

  const importIgnoredList = useCallback(
    (file) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const data = JSON.parse(e.target.result);
            if (!Array.isArray(data)) {
              reject(new Error("Invalid file format: expected a JSON array."));
              return;
            }
            const imported = new Set(
              data
                .filter((item) => typeof item === "string")
                .map((item) => item.trim().toLowerCase())
                .filter(Boolean)
            );
            setIgnoredUsers(imported);
            persistIgnoredUsers(imported);
            resolve(imported.size);
          } catch (err) {
            reject(new Error("Error loading file: " + err.message));
          }
        };
        reader.onerror = () => reject(new Error("Failed to read the file."));
        reader.readAsText(file);
      }),
    []
  );

  return {
    ignoredUsers,
    ignoreUser,
    ignoreMany,
    unignoreUser,
    clearAllIgnored,
    exportIgnoredList,
    importIgnoredList,
  };
}
