import React, { useState } from "react";
import { Upload, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import * as XLSX from "xlsx";
import axios from "axios";

const BulkImport = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setStatus({ type: "", msg: "" });

    const reader = new FileReader();

    reader.onload = async (evt) => {
      try {
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: "binary" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rawData = XLSX.utils.sheet_to_json(ws);

        console.log("Raw Excel Data:", rawData); // Check your F12 Console for this!

        const formattedData = rawData
          .filter((row) => row.Question || row.Course) // Skip empty rows
          .map((row) => {
            // Helper to find column even with spaces/case issues
            const findKey = (name) =>
              Object.keys(row).find(
                (k) => k.trim().toLowerCase() === name.toLowerCase(),
              );

            return {
              course_name: row[findKey("Course")] || "",
              difficulty: row[findKey("Difficulty")] || "Medium",
              question_text: row[findKey("Question")] || "",
              options: [
                row[findKey("Opt1")] || "",
                row[findKey("Opt2")] || "",
                row[findKey("Opt3")] || "",
                row[findKey("Opt4")] || "",
              ],
              correct_option: parseInt(row[findKey("CorrectIndex")]),
            };
          });

        // Final Validation: Ensure we actually have data
        if (formattedData.length === 0 || !formattedData[0].question_text) {
          throw new Error("Missing data in required columns");
        }

        const response = await axios.post(
          "http://localhost:5000/api/questions/bulk",
          {
            questions: formattedData,
          },
        );

        setStatus({
          type: "success",
          msg: `${response.data.count} questions imported!`,
        });
      } catch (err) {
        console.error("Detailed Error:", err);
        setStatus({
          type: "error",
          msg: "File Error: " + (err.response?.data?.message || err.message),
        });
      } finally {
        setLoading(false);
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="text-center space-y-6">
      {status.msg && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 ${status.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
        >
          {status.type === "success" ? (
            <CheckCircle size={20} />
          ) : (
            <AlertCircle size={20} />
          )}
          <span className="font-medium">{status.msg}</span>
        </div>
      )}

      <div className="relative border-2 border-dashed border-slate-200 rounded-3xl p-12 bg-slate-50 hover:border-blue-400 transition-colors group">
        <input
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          accept=".xlsx, .xls, .csv"
          onChange={handleFileUpload}
          disabled={loading}
        />
        <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
          {loading ? (
            <Loader2 className="text-blue-500 animate-spin" />
          ) : (
            <Upload className="text-blue-500" />
          )}
        </div>
        <h3 className="text-lg font-bold text-slate-800">
          {loading ? "Processing File..." : "Upload Excel File"}
        </h3>
        <p className="text-slate-500 mb-6">
          Drag and drop your .xlsx or .csv file here
        </p>
        <button className="bg-white border border-slate-300 px-6 py-2 rounded-full font-medium text-slate-700 pointer-events-none">
          Browse Files
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-left">
        <h4 className="text-blue-800 font-bold mb-2">Import Requirements:</h4>
        <ul className="text-sm text-blue-700 space-y-1 list-disc ml-5">
          <li>
            Columns:{" "}
            <b>
              Course, Difficulty, Question, Opt1, Opt2, Opt3, Opt4, CorrectIndex
            </b>
          </li>
          <li>CorrectIndex should be 0, 1, 2, or 3.</li>
        </ul>
      </div>
    </div>
  );
};

export default BulkImport;
