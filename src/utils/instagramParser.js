import JSZip from "jszip";
import { analyzeInstagramData, normalizeDataArray } from "./instagramAnalyzer.js";

export { validateZipFile } from "./instagramAnalyzer.js";

/**
 * Extract and parse all followers_*.json and following.json files from an Instagram export ZIP.
 * @param {File|Blob|ArrayBuffer} zipFile
 */
export async function parseInstagramZip(zipFile) {
  const zip = new JSZip();
  const contents = await zip.loadAsync(zipFile);

  const followerEntries = [];
  const followingEntries = [];

  for (const [filename, entry] of Object.entries(contents.files)) {
    if (entry.dir) continue;
    const lowerName = filename.toLowerCase();

    if (/(?:^|\/)followers(?:_\d+)?\.json$/.test(lowerName)) {
      followerEntries.push(entry);
    } else if (
      /(?:^|\/)following(?:_\d+)?\.json$/.test(lowerName) &&
      !lowerName.includes("hashtag") &&
      !lowerName.includes("restricted") &&
      !lowerName.includes("close_friends")
    ) {
      followingEntries.push(entry);
    }
  }

  if (followerEntries.length === 0) {
    throw new Error("followers_1.json (or followers.json) file not found in ZIP");
  }

  if (followingEntries.length === 0) {
    throw new Error("following.json file not found in ZIP");
  }

  const followersData = [];
  for (const entry of followerEntries) {
    const text = await entry.async("text");
    followersData.push(...normalizeDataArray(JSON.parse(text)));
  }

  const followingData = [];
  for (const entry of followingEntries) {
    const text = await entry.async("text");
    followingData.push(...normalizeDataArray(JSON.parse(text)));
  }

  return analyzeInstagramData(followersData, followingData);
}
