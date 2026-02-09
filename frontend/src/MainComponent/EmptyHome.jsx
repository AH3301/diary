import { useNavigate } from "react-router-dom";
import { LockKeyhole } from "lucide-react";

export default function EmptyHome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-10 text-center">

        {/* Icon */}
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-indigo-50">
          <LockKeyhole className="h-7 w-7 text-indigo-600" />
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-slate-900">
          No Diaries Found
        </h2>

        {/* Description */}
        <p className="mt-3 text-slate-600 leading-relaxed">
          You haven’t created any diary entries yet.  
          When you do, each entry will be protected using
          <strong> AES-256 encryption</strong> to keep your
          personal thoughts private.
        </p>

        {/* AES Info Box */}
        <div className="mt-6 rounded-lg bg-slate-50 border border-slate-200 p-4 text-left">
          <p className="text-sm text-slate-700">
            🔐 <strong>Encryption:</strong> Diary content is encrypted before
            being stored. Only you can decrypt and read it.
          </p>
        </div>

        {/* Action */}
        <button
          onClick={() => navigate("/write")}
          className="mt-8 rounded-md bg-cyan-600 px-6 py-3 text-sm font-medium text-white hover:bg-cyan-700"
        >
          Create your first encrypted diary
        </button>
      </div>
    </div>
  );
}