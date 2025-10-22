import React, { useRef, useState } from "react";
import client from "../api/apiClient";

export default function FileUploader({ taskId, onUploaded }: { taskId: string; onUploaded?: () => void }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;

    const fd = new FormData();
    for (const f of Array.from(files)) {
      if (f.size > 10 * 1024 * 1024) { // 10MB
        alert(`${f.name} exceeds 10MB`);
        return;
      }
      fd.append("files", f);
    }
    fd.append("taskId", taskId);

    setUploading(true);
    try {
      await client.post("/files/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
      onUploaded?.();
    } catch (err) {
      alert("Upload failed");
      console.error(err);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current?.click()}
        className="card"
        style={{ border: dragOver ? "2px dashed #2563eb" : "2px dashed transparent", cursor: "pointer" }}
      >
        <p>Drag & drop files here or click to upload</p>
        <input ref={inputRef} type="file" multiple onChange={(e) => handleFiles(e.target.files)} style={{ display: "none" }} />
        <div className="note">Allowed: png, jpeg, pdf, txt, zip. Max 10 MB each.</div>
      </div>
      {uploading && <div className="note">Uploading...</div>}
    </div>
  );
}
