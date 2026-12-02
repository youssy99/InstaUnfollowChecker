const MAX_ZIP_SIZE_BYTES = 100 * 1024 * 1024;

const VALID_ZIP_MIME_TYPES = new Set([
  "application/zip",
  "application/x-zip-compressed",
  "application/x-zip",
  "multipart/x-zip",
  "application/octet-stream",
]);

/**
 * Validate that the selected file is a .zip archive within the size limit.
 * @param {File} file
 * @returns {string|null} Error message or null if valid.
 */
export function validateZipFile(file) {
  if (!file || !file.name) {
    return "No file selected";
  }

  if (!file.name.toLowerCase().endsWith(".zip")) {
    return "File must have a .zip extension";
  }

  if (file.type && !VALID_ZIP_MIME_TYPES.has(file.type)) {
    return "File must be a valid ZIP archive";
  }

  if (file.size > MAX_ZIP_SIZE_BYTES) {
    return "File is too large (max 100MB)";
  }

  return null;
}

/**
 * Extract an Instagram username from either followers or following JSON entries.
 * Supports both `string_list_data[0].value` and `title` formats.
 * @param {Record<string, any>} item
 * @returns {string|null}
 */
export function extractUsername(item) {
  if (!item || typeof item !== "object") return null;

  const candidates = [
    item.string_list_data?.[0]?.value,
    item.title,
    item.value,
    item.username,
  ];

  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }

  return null;
}

/**
 * Unwrap Instagram JSON data when wrapped in an object (e.g. { relationships_following: [...] }).
 * @param {unknown} raw
 * @returns {Array<Record<string, any>>}
 */
export function normalizeDataArray(raw) {
  if (Array.isArray(raw)) {
    return raw;
  }

  if (raw && typeof raw === "object") {
    for (const value of Object.values(raw)) {
      if (Array.isArray(value)) {
        return value;
      }
    }
  }

  return [];
}

/**
 * Analyze followers and following arrays and return deduplicated counts and unfollowers.
 * @param {Array<Record<string, any>>} followersData
 * @param {Array<Record<string, any>>} followingData
 * @returns {{
 *   followersCount: number,
 *   followingCount: number,
 *   mutualCount: number,
 *   allUnfollowers: Array<{ username: string, timestamp: number|null }>
 * }}
 */
export function analyzeInstagramData(followersData, followingData) {
  const followerUsernames = new Set();

  for (const follower of followersData) {
    const username = extractUsername(follower);
    if (username) {
      followerUsernames.add(username.toLowerCase());
    }
  }

  const followingMap = new Map();
  for (const following of followingData) {
    const username = extractUsername(following);
    if (!username) continue;

    const key = username.toLowerCase();
    if (!followingMap.has(key)) {
      followingMap.set(key, {
        username,
        timestamp: following.string_list_data?.[0]?.timestamp ?? null,
      });
    }
  }

  const allUnfollowers = [];
  let mutualCount = 0;

  for (const [key, entry] of followingMap.entries()) {
    if (followerUsernames.has(key)) {
      mutualCount += 1;
    } else {
      allUnfollowers.push(entry);
    }
  }

  allUnfollowers.sort((a, b) =>
    a.username.toLowerCase().localeCompare(b.username.toLowerCase())
  );

  return {
    followersCount: followerUsernames.size,
    followingCount: followingMap.size,
    mutualCount,
    allUnfollowers,
  };
}
