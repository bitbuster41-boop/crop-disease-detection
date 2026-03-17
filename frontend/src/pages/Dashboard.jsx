import { useState, useRef } from "react";
import axios from "axios";
import { supabase } from "../lib/supabase";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploadSource, setUploadSource] = useState("device");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("File size must be less than 10MB");
        return;
      }
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      if (file.size > 10 * 1024 * 1024) {
        alert("File size must be less than 10MB");
        return;
      }
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleAnalyze = async () => {
    if (!image) return;

    setAnalyzing(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      const formData = new FormData();
      formData.append("image", image);

      const response = await axios.post(
        "http://localhost:5000/api/predict",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${session.access_token}`
          }
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error("Error analyzing image:", error);
      alert("Failed to analyze image");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold">Plant Disease Detection</h1>
        <p className="text-gray-500 mt-2">
          Upload an image of your plant to detect diseases using AI.
        </p>

        <div className="mt-8 bg-white p-6 rounded-xl shadow max-w-2xl">
          <h2 className="font-semibold mb-4 text-lg">Upload Plant Image</h2>

          <div className="flex gap-4 mb-4">
            <button
              onClick={() => setUploadSource("device")}
              className={`px-4 py-2 rounded ${
                uploadSource === "device"
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              From Device
            </button>
            <button
              onClick={() => setUploadSource("saved")}
              className={`px-4 py-2 rounded ${
                uploadSource === "saved"
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              From Saved
            </button>
          </div>

          {uploadSource === "device" && (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="border-2 border-dashed border-gray-300 p-10 text-center rounded-lg hover:border-green-500 transition"
            >
              <p className="text-gray-500 mb-2">
                Drag & drop your image here
              </p>
              <p className="text-gray-400 text-sm mb-4">or click to browse files</p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />

              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
              >
                Select Image
              </button>

              <p className="text-xs text-gray-400 mt-4">
                Supported formats: JPG, PNG, WebP
              </p>
              <p className="text-xs text-gray-400">Maximum size: 10MB</p>
            </div>
          )}

          {uploadSource === "saved" && (
            <div className="text-center text-gray-500 py-10">
              No saved images yet
            </div>
          )}
        </div>

        <div className="mt-8 bg-white p-6 rounded-xl shadow max-w-2xl">
          <h2 className="font-semibold mb-4 text-lg">Analysis Result</h2>

          {!preview ? (
            <div className="text-gray-400 text-center py-10">
              Upload an image to see the analysis results.
            </div>
          ) : (
            <div>
              <img
                src={preview}
                alt="plant preview"
                className="rounded-lg mb-4 max-h-64 mx-auto"
              />
              
              {!result ? (
                <div className="text-center">
                  <button
                    onClick={handleAnalyze}
                    disabled={analyzing}
                    className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 disabled:bg-gray-400"
                  >
                    {analyzing ? "Analyzing..." : "Analyze Image"}
                  </button>
                </div>
              ) : (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-lg mb-2">
                    Disease: {result.disease}
                  </p>
                  <p className="text-gray-600 mb-2">
                    Confidence: {result.confidence}
                  </p>
                  <p className="text-gray-600">
                    Treatment: {result.treatment}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
