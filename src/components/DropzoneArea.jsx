import { useDropzone } from "react-dropzone";

export default function DropzoneArea({
  onDrop,
  file,
  error,
  isProcessing,
}) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/zip": [".zip"],
      "application/x-zip-compressed": [".zip"],
      "application/octet-stream": [".zip"],
    },
    maxFiles: 1,
    multiple: false,
  });

  return (
    <div
      {...getRootProps({
        className: `dropzone ${isDragActive ? "dropzone--active" : ""}`,
        "aria-label": "Upload Instagram export ZIP file",
      })}
    >
      <input {...getInputProps()} />

      {isDragActive ? (
        <p className="dropzone__title">Drop the ZIP file here...</p>
      ) : (
        <div>
          <p className="dropzone__title">
            Drag your Instagram ZIP file here
          </p>
          <p className="dropzone__subtitle">
            or click to select it (max 100 MB, processed 100% locally)
          </p>
        </div>
      )}

      {error && (
        <p className="alert alert--error" role="alert">
          {error}
        </p>
      )}

      {file && !error && !isProcessing && (
        <p className="alert alert--success">
          File loaded: <strong>{file.name}</strong>
        </p>
      )}
    </div>
  );
}
