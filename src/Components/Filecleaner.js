import { useEffect, useState } from "react";

function Filecleaner() {
 const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);

  // Fetch all files
  const fetchFiles = async () => {
    const res = await fetch("http://localhost:5000/api/files");
    const data = await res.json();
    setFiles(data);
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  // Upload file
  const uploadFile = async () => {
    if (!file) return alert("Select a file first!");
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/api/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert("File uploaded!");
      setFile(null);
      fetchFiles();
    } else {
      alert("Upload failed");
    }
  };

  // Delete single file
  const deleteFile = async (id) => {
    const res = await fetch(`http://localhost:5000/api/file/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      alert("File deleted!");
      fetchFiles();
    }
  };

  // Clear cache
  const clearCache = async () => {
    const res = await fetch("http://localhost:5000/api/clear-cache", {
      method: "DELETE",
    });
    if (res.ok) {
      alert("Cache cleared!");
    }
  };

  return (
    <div className="container">
      <h2>File Cleaner</h2>

      <div className="upload-section">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={uploadFile}>Upload</button>
      </div>

      <div className="file-list">
        <h3>Uploaded Files</h3>
        <ul>
          {files.map((f) => (
            <li key={f._id}>
              {f.filename}
              <button onClick={() => deleteFile(f._id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      <button className="clear-cache" onClick={clearCache}>
        Clear Cache
      </button>
    </div>
  );
}

export default Filecleaner;
