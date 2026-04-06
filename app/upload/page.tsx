"use client";

import { useState } from "react";
import { parseCSV } from "@/lib/csvParser";

export default function UploadPage() {
  const [data, setData] = useState<Record<string, any>[]>([]);
  const [error, setError] = useState<string>("");

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    try {
      setError("");

      const file = e.target.files?.[0];

      if (!file) return;

      // ✅ File type validation
      if (!file.name.toLowerCase().endsWith(".csv")) {
        setError("Please upload a valid CSV file");
        return;
      }

      // ✅ File size validation (optional - 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("File size should be less than 5MB");
        return;
      }

      const parsed = await parseCSV(file);

      if (!parsed.length) {
        setError("CSV file is empty or invalid");
        return;
      }

      setData(parsed);
    } catch (err) {
      console.error(err);
      setError("Something went wrong while parsing the file");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Upload Dataset
      </h1>

      {/* ✅ Accessible label */}
      <label
        htmlFor="fileUpload"
        className="block mb-2 font-medium"
      >
        Upload CSV File
      </label>

      <input
        id="fileUpload"
        type="file"
        accept=".csv"
        onChange={handleUpload}
        className="border p-2 w-full"
      />

      {/* ✅ Error message */}
      {error && (
        <p className="text-red-500 mt-2">{error}</p>
      )}

      {/* ✅ Preview data */}
      {data.length > 0 && (
        <div className="mt-6">
          <h2 className="font-semibold mb-2">
            Preview (First 5 rows)
          </h2>
          <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">
            {JSON.stringify(data.slice(0, 5), null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}