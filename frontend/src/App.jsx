import { useState } from "react";
import "./App.css";

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function send(endpoint) {
    if (!file) return alert("Pilih file dulu");

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setResult(null);

    const res = await fetch(`http://localhost:3000/${endpoint}`, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult({ ...data, type: endpoint });
    setLoading(false);
  }

  return (
    <div className="page">
      <div className="card">
        <h1>📄 Blockchain File Verification</h1>
        <p className="subtitle">
          Upload → Hash → Blockchain (Polygon Amoy) → Verify
        </p>

        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        <div className="buttons">
          <button className="primary" onClick={() => send("upload")}>
            Upload & Save
          </button>
          <button className="secondary" onClick={() => send("verify")}>
            Verify File
          </button>
        </div>

        {loading && <p className="loading">⏳ Memproses...</p>}

        {result && (
          <div className="result">
            {result.result && (
              <span
                className={`badge ${
                  result.result === "VALID" ? "valid" : "invalid"
                }`}
              >
                {result.result}
              </span>
            )}

            <p>
              <b>File:</b> {result.filename}
            </p>

            <p>
              <b>SHA-256 Hash:</b>
            </p>
            <div className="hash">{result.sha256}</div>

            {result.blockchainTx && (
              <div className="tx">
                <p><b>Blockchain Tx:</b>
                </p>
                <a
                  href={`https://amoy.polygonscan.com/tx/${result.blockchainTx}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="txlink"
                >
                  Lihat di Polygon Amoy Explorer
                  </a>
              </div>
            )}


          </div>
        )}
      </div>
    </div>
  );
}
