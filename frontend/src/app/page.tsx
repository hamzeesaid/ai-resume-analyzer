"use client";
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: useCallback((files: File[]) => setFile(files[0]), []),
    accept: { "application/pdf": [], "text/plain": [] },
    maxFiles: 1,
  });

  const analyze = async () => {
    if (!file || !jobDescription.trim()) return;
    setLoading(true);
    setError(null);
    const form = new FormData();
    form.append("resume", file);
    form.append("job_description", jobDescription);
    try {
      const { data } = await axios.post(`${API}/api/analyze`, form);
      setResult(data);
    } catch (e: any) {
      setError(e.response?.data?.detail || "Analysis failed");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">AI Resume Analyzer</h1>
      <p className="text-gray-400 mb-8">Upload your resume + paste a job description for instant AI feedback</p>

      {!result ? (
        <div className="space-y-6">
          <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${isDragActive ? "border-blue-500 bg-blue-500/10" : "border-gray-700 hover:border-gray-500"}`}>
            <input {...getInputProps()} />
            {file ? (
              <p className="text-green-400">✓ {file.name}</p>
            ) : (
              <p className="text-gray-400">Drop your resume (PDF or TXT) or click to browse</p>
            )}
          </div>

          <textarea
            className="w-full h-48 bg-gray-800 rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            onClick={analyze}
            disabled={!file || !jobDescription.trim() || loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-40 py-4 rounded-xl font-semibold transition-colors"
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-gray-800 rounded-xl p-6 text-center">
            <p className="text-6xl font-bold text-blue-400">{result.match_score}%</p>
            <p className="text-gray-400 mt-2">Match Score</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-xl p-5">
              <h3 className="font-semibold mb-3 text-green-400">Strengths</h3>
              <ul className="text-sm space-y-1">{result.strengths.map((s: string, i: number) => <li key={i}>• {s}</li>)}</ul>
            </div>
            <div className="bg-gray-800 rounded-xl p-5">
              <h3 className="font-semibold mb-3 text-red-400">Missing Skills</h3>
              <div className="flex flex-wrap gap-2">{result.missing_skills.map((s: string, i: number) => <span key={i} className="bg-red-900/40 text-red-300 text-xs px-2 py-1 rounded">{s}</span>)}</div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl p-5">
            <h3 className="font-semibold mb-3">Overall Feedback</h3>
            <p className="text-gray-300 text-sm">{result.overall_feedback}</p>
          </div>

          <button onClick={() => setResult(null)} className="w-full border border-gray-600 py-3 rounded-xl text-sm hover:bg-gray-800 transition-colors">
            Analyze Another Resume
          </button>
        </div>
      )}
    </main>
  );
}
