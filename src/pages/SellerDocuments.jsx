import { useState } from "react";
import { motion } from "framer-motion";
import { FiUpload, FiFileText, FiEye, FiTrash2, FiArrowRight, FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom"; // ✅ ADD THIS

export default function SellerDocuments() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate(); // ✅ ADD THIS

  const [files, setFiles] = useState({
    identity: null,
    business: null,
    bank: null,
  });

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      setFiles({ ...files, [type]: file });
    }
  };

  const deleteFile = (type) => {
    setFiles({ ...files, [type]: null });
  };

  const progress = ((step - 1) / 3) * 100;

  // ✅ SUBMIT FUNCTION
  const handleSubmitAll = () => {
    alert("Documents Submitted for Verification 🚀");
    navigate("/seller/pending"); // ✅ Redirect
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] flex justify-center p-6">

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Document Verification</h2>
              <p className="text-sm opacity-80">Step {step} of 3</p>
            </div>
            <div className="text-right">
              <h3 className="text-2xl font-bold">{Math.round(progress)}%</h3>
              <p className="text-xs">Complete</p>
            </div>
          </div>

          {/* STEP BAR */}
          <div className="flex items-center mt-6">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1 flex items-center">
                <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold 
                  ${step > s ? "bg-green-500" : step === s ? "bg-yellow-400" : "bg-white/30"}`}>
                  {step > s ? "✓" : s}
                </div>
                {s !== 3 && (
                  <div className={`flex-1 h-1 mx-2 ${step > s ? "bg-green-500" : "bg-white/30"}`}></div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-between text-xs mt-2">
            <span>Identity</span>
            <span>Business</span>
            <span>Bank</span>
          </div>
        </div>

        {/* BODY */}
        <div className="p-6">

          {step === 1 && (
            <DocUploadCard
              title="Identity Proof"
              desc="Upload Aadhaar Card, PAN Card, or Passport"
              file={files.identity}
              onUpload={(e) => handleFileUpload(e, "identity")}
              onDelete={() => deleteFile("identity")}
            />
          )}

          {step === 2 && (
            <DocUploadCard
              title="Business Proof"
              desc="Upload GST Certificate or Business Registration"
              file={files.business}
              onUpload={(e) => handleFileUpload(e, "business")}
              onDelete={() => deleteFile("business")}
            />
          )}

          {step === 3 && (
            <DocUploadCard
              title="Bank Details"
              desc="Upload Cancelled Cheque or Bank Statement"
              file={files.bank}
              onUpload={(e) => handleFileUpload(e, "bank")}
              onDelete={() => deleteFile("bank")}
            />
          )}

          {/* BUTTONS */}
          <div className="flex justify-between mt-6">
            <button
              disabled={step === 1}
              onClick={() => setStep(step - 1)}
              className="px-5 py-2 bg-gray-100 rounded-lg flex items-center gap-2 text-sm"
            >
              <FiArrowLeft /> Previous
            </button>

            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2"
              >
                Next Document <FiArrowRight />
              </button>
            ) : (
              <button
                onClick={handleSubmitAll} // ✅ CHANGED HERE
                className="px-6 py-2 bg-green-600 text-white rounded-lg flex items-center gap-2"
              >
                <FiCheckCircle /> Submit All for Verification
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENT ================= */

function DocUploadCard({ title, desc, file, onUpload, onDelete }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="bg-white border rounded-xl shadow p-5">

      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white">
          <FiFileText />
        </div>
        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-gray-500">{desc}</p>
        </div>
      </div>

      {!file && (
        <label className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center cursor-pointer hover:bg-gray-50 transition">
          <FiUpload className="text-3xl text-purple-600 mb-2" />
          <p className="font-semibold">Click or Drag to Upload</p>
          <p className="text-xs text-gray-500">Max 5MB (PDF, JPG, PNG)</p>
          <input type="file" className="hidden" onChange={onUpload} />
        </label>
      )}

      {file && (
        <div className="mt-4 bg-green-50 border border-green-200 p-4 rounded-lg flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center">✓</div>
            <div>
              <p className="font-semibold">{file.name}</p>
              <p className="text-xs text-gray-500">
                Size: {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="px-3 py-1 bg-blue-600 text-white rounded flex items-center gap-1 text-sm">
              <FiEye /> View
            </button>
            <button onClick={onDelete} className="px-3 py-1 bg-red-600 text-white rounded flex items-center gap-1 text-sm">
              <FiTrash2 /> Delete
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
