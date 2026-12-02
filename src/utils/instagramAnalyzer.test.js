import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  analyzeInstagramData,
  extractUsername,
  normalizeDataArray,
  validateZipFile,
} from "./instagramAnalyzer.js";

describe("validateZipFile", () => {
  it("accepts valid .zip files including application/octet-stream", () => {
    assert.equal(
      validateZipFile({ name: "export.zip", type: "application/zip", size: 1024 }),
      null
    );
    assert.equal(
      validateZipFile({
        name: "export.zip",
        type: "application/octet-stream",
        size: 1024,
      }),
      null
    );
  });

  it("rejects non-zip extension and oversized files", () => {
    assert.match(
      validateZipFile({ name: "export.json", type: "application/json", size: 100 }),
      /\.zip/
    );
    assert.match(
      validateZipFile({
        name: "huge.zip",
        type: "application/zip",
        size: 101 * 1024 * 1024,
      }),
      /too large/
    );
  });
});

describe("extractUsername", () => {
  it("extracts from string_list_data, title, value, and username", () => {
    assert.equal(
      extractUsername({ string_list_data: [{ value: "alice" }] }),
      "alice"
    );
    assert.equal(extractUsername({ title: "bob" }), "bob");
    assert.equal(extractUsername({ value: "charlie" }), "charlie");
    assert.equal(extractUsername({ username: "dave" }), "dave");
    assert.equal(extractUsername({ title: "   " }), null);
    assert.equal(extractUsername(null), null);
  });
});

describe("normalizeDataArray", () => {
  it("unwraps object-wrapped arrays", () => {
    const arr = [{ title: "user1" }];
    assert.deepEqual(normalizeDataArray(arr), arr);
    assert.deepEqual(normalizeDataArray({ relationships_following: arr }), arr);
    assert.deepEqual(normalizeDataArray({}), []);
  });
});

describe("analyzeInstagramData", () => {
  it("handles mixed schemas, case-insensitivity, duplicates, and mutual counts", () => {
    const followers = [
      { string_list_data: [{ value: "Alice" }] },
      { string_list_data: [{ value: "bob" }] },
      { string_list_data: [{ value: "alice" }] },
    ];

    const following = [
      { title: "alice", string_list_data: [{ timestamp: 1000 }] },
      { string_list_data: [{ value: "Charlie", timestamp: 2000 }] },
      { title: "bob", string_list_data: [{ timestamp: 1500 }] },
      { title: "zack", string_list_data: [{ timestamp: 3000 }] },
      { title: "Charlie", string_list_data: [{ timestamp: 2000 }] },
    ];

    const result = analyzeInstagramData(followers, following);

    assert.equal(result.followersCount, 2);
    assert.equal(result.followingCount, 4);
    assert.equal(result.mutualCount, 2);
    assert.deepEqual(result.allUnfollowers, [
      { username: "Charlie", timestamp: 2000 },
      { username: "zack", timestamp: 3000 },
    ]);
  });
});
