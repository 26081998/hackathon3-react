"use client";

import { MessageRecord, intentTone, decisionTone, actionTone } from "@/lib/message-types";

interface MessageDetailModalProps {
  message: MessageRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export function MessageDetailModal({ message, isOpen, onClose }: MessageDetailModalProps) {
  if (!isOpen || !message) return null;

  function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 transition-opacity"
        onClick={onClose}
        style={{ animation: "fadeIn 0.2s ease-out" }}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        style={{ animation: "slideUp 0.3s ease-out" }}
      >
        <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-white shadow-2xl">
          {/* Header */}
          <div className="sticky top-0 border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Message Details</h2>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-slate-200 transition-colors"
              aria-label="Close modal"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* ID and Metadata */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Message ID</label>
                <div className="mt-1 flex items-center gap-2">
                  <code className="font-mono text-sm text-slate-900 bg-slate-100 px-3 py-2 rounded">
                    {message.id}
                  </code>
                  <button
                    onClick={() => copyToClipboard(message.id.toString())}
                    className="text-slate-500 hover:text-slate-700"
                    title="Copy ID"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1m-1-5l-4-4m0 0L8 9m4-4v12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600">Created At</label>
                <p className="mt-1 text-sm text-slate-900">{formatDate(message.created_at)}</p>
              </div>
            </div>

            {/* Main Message */}
            <div>
              <label className="text-sm font-medium text-slate-600">Message</label>
              <p className="mt-2 rounded-lg bg-slate-50 p-4 text-slate-900 leading-relaxed border border-slate-200">
                {message.message}
              </p>
            </div>

            {/* Metadata Badges */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <label className="text-xs font-medium text-slate-600">Intent</label>
                <div className="mt-2">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium border ${intentTone(message.intent)}`}>
                    {message.intent}
                  </span>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Confidence</label>
                <div className="mt-2">
                  <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-800 border border-sky-300">
                    {message.confidence}%
                  </span>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Decision</label>
                <div className="mt-2">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium border ${decisionTone(message.decision)}`}>
                    {message.decision}
                  </span>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Action</label>
                <div className="mt-2">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium border ${actionTone(message.action)}`}>
                    {message.action.replace("-", " ")}
                  </span>
                </div>
              </div>
            </div>

            {/* Team */}
            <div>
              <label className="text-sm font-medium text-slate-600">Assigned Team</label>
              <p className="mt-2 rounded-lg bg-slate-50 p-3 text-sm font-medium text-slate-900 border border-slate-200">
                {message.assigned_team}
              </p>
            </div>

            {/* Response */}
            <div>
              <label className="text-sm font-medium text-slate-600">Response</label>
              <p className="mt-2 rounded-lg bg-emerald-50 p-4 text-slate-900 leading-relaxed border border-emerald-200">
                {message.response}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-slate-200 bg-slate-50 px-6 py-4">
            <button
              onClick={onClose}
              className="w-full rounded-full bg-slate-900 py-2.5 text-sm font-semibold text-white transition-all hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </>
  );
}
