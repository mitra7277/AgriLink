/* eslint-disable no-unused-vars */
import { useState } from "react";
import api from "../services/api";

export default function DiseaseCheck() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setErrorMsg("Please upload a leaf image first.");
      return;
    }

    try {
      setLoading(true);
      setErrorMsg("");

      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("image", file);

      const res = await api.post("/ai/disease", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setResult(res.data);
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err.response?.data?.message || "Failed to analyze image. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-green-500 to-lime-400 p-4">

      <div className="bg-white/20 backdrop-blur-xl shadow-2xl border border-white/30
                      p-8 md:p-10 rounded-3xl w-full max-w-3xl animate-fadeIn">

        <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center drop-shadow-lg">
          AI Crop Disease Detector 🍃
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 grid md:grid-cols-2 gap-8 items-start">

          <div className="space-y-4">
            <label className="text-white font-semibold block">Leaf Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-sm text-white
                         file:bg-green-100 file:text-green-700 hover:file:bg-green-200"
            />

            {preview && (
              <img
                src={preview}
                alt="Leaf preview"
                className="rounded-2xl shadow-lg w-full max-h-64 object-cover"
              />
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 text-lg rounded-xl text-white font-bold
                         bg-gradient-to-r from-green-700 to-lime-500"
            >
              {loading ? "Analyzing..." : "Analyze Disease"}
            </button>

            {errorMsg && <p className="text-red-200">{errorMsg}</p>}
          </div>

          <div className="bg-white/80 rounded-2xl shadow-xl p-5 min-h-[220px]">
            {!result && <p className="text-gray-700">Upload an image...</p>}

            {result && (
              <div>
                <p><b>Disease:</b> {result.disease}</p>
                <p><b>Confidence:</b> {Math.round(result.confidence * 100)}%</p>
                <p><b>Advice:</b> {result.advice}</p>
              </div>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}
