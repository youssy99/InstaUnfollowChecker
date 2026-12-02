import { useState, useCallback, useMemo } from "react";
import "./App.css";
import DropzoneArea from "./components/DropzoneArea";
import HowToGuide from "./components/HowToGuide";
import IgnoredUsersPanel from "./components/IgnoredUsersPanel";
import StatsGrid from "./components/StatsGrid";
import UnfollowersList from "./components/UnfollowersList";
import { useIgnoredUsers } from "./hooks/useIgnoredUsers";
import { parseInstagramZip, validateZipFile } from "./utils/instagramParser";

function App() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const {
    ignoredUsers,
    ignoreUser,
    ignoreMany,
    unignoreUser,
    clearAllIgnored,
    exportIgnoredList,
    importIgnoredList,
  } = useIgnoredUsers();

  const visibleUnfollowers = useMemo(() => {
    if (!analysis) return [];
    return analysis.allUnfollowers.filter(
      (user) => !ignoredUsers.has(user.username.toLowerCase())
    );
  }, [analysis, ignoredUsers]);

  const stats = useMemo(() => {
    if (!analysis) return null;
    return {
      followers: analysis.followersCount,
      following: analysis.followingCount,
      mutualFollows: analysis.mutualCount,
      unfollowers: visibleUnfollowers.length,
      ignored: ignoredUsers.size,
    };
  }, [analysis, visibleUnfollowers.length, ignoredUsers.size]);

  const handleDrop = useCallback(async (acceptedFiles, rejectedFiles) => {
    setError("");
    setNotice(null);
    setAnalysis(null);

    if (rejectedFiles.length > 0) {
      setError("Please upload ZIP files only.");
      return;
    }

    if (acceptedFiles.length === 0) return;

    const selectedFile = acceptedFiles[0];
    const validationError = validateZipFile(selectedFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    setFile(selectedFile);
    setIsProcessing(true);

    try {
      const result = await parseInstagramZip(selectedFile);
      setAnalysis(result);
    } catch (err) {
      setError("Error during analysis: " + err.message);
      console.error("Analysis error:", err);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleIgnoreAll = () => {
    if (visibleUnfollowers.length === 0) return;
    const count = visibleUnfollowers.length;
    if (
      window.confirm(
        `Do you want to ignore all ${count} users who don’t follow you?`
      )
    ) {
      ignoreMany(visibleUnfollowers.map((u) => u.username));
      setNotice({
        type: "info",
        text: `${count} users added to your ignore list.`,
      });
    }
  };

  const handleClearAllIgnored = () => {
    if (window.confirm("Do you want to delete all ignored users?")) {
      clearAllIgnored();
      setNotice({ type: "info", text: "Ignored users list cleared." });
    }
  };

  const handleImportIgnored = async (importedFile) => {
    try {
      const count = await importIgnoredList(importedFile);
      setNotice({
        type: "info",
        text: `Imported ${count} ignored users.`,
      });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    }
  };

  const handleExportText = () => {
    const text = visibleUnfollowers.map((u) => u.username).join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "unfollowers.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1 className="app-header__title">InstaUnfollowChecker</h1>
        <p className="app-header__subtitle">
          Discover who doesn’t follow you back — 100% locally in your browser.
        </p>
      </header>

      <DropzoneArea
        onDrop={handleDrop}
        file={file}
        error={error}
        isProcessing={isProcessing}
      />

      <HowToGuide />

      {notice && (
        <div
          className={`notice-banner notice-banner--${notice.type}`}
          role="status"
        >
          <span>{notice.text}</span>
          <button
            type="button"
            className="notice-banner__close"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      {isProcessing && (
        <div className="processing-banner" role="status">
          Processing your Instagram archive...
        </div>
      )}

      {(ignoredUsers.size > 0 || stats) && (
        <IgnoredUsersPanel
          ignoredUsers={ignoredUsers}
          onUnignore={unignoreUser}
          onClearAll={handleClearAllIgnored}
          onExport={exportIgnoredList}
          onImport={handleImportIgnored}
        />
      )}

      <StatsGrid stats={stats} />

      <UnfollowersList
        unfollowers={visibleUnfollowers}
        onIgnoreUser={ignoreUser}
        onIgnoreAll={handleIgnoreAll}
        onExportText={handleExportText}
      />
    </main>
  );
}

export default App;
