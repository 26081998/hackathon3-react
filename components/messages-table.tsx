"use client";

import { MessageRecord, intentTone, decisionTone, actionTone, confidenceTone } from "@/lib/message-types";

interface MessagesTableProps {
  messages: MessageRecord[];
  sortField?: keyof MessageRecord;
  sortOrder?: "asc" | "desc";
  onSort?: (field: keyof MessageRecord) => void;
  onRowClick?: (message: MessageRecord) => void;
}

export function MessagesTable({
  messages,
  sortField,
  sortOrder = "asc",
  onSort,
  onRowClick,
}: MessagesTableProps) {
  function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getSortIndicator(field: keyof MessageRecord): string {
    if (sortField !== field) return "";
    return sortOrder === "asc" ? " ↑" : " ↓";
  }

  function handleHeaderClick(field: keyof MessageRecord) {
    if (onSort) {
      onSort(field);
    }
  }

  const truncateText = (text: string, maxLength: number = 100): string => {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + "...";
    }
    return text;
  };

  return (
    <div className="relative overflow-x-auto rounded-[28px]  border-slate-200 bg-white shadow-md">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th
              onClick={() => handleHeaderClick("id")}
              className="cursor-pointer select-none px-4 py-3 text-left font-semibold text-slate-900 hover:bg-slate-100"
            >
              ID{getSortIndicator("id")}
            </th>
            <th
              onClick={() => handleHeaderClick("message")}
              className="cursor-pointer select-none px-4 py-3 text-left font-semibold text-slate-900 hover:bg-slate-100"
            >
              Message{getSortIndicator("message")}
            </th>
            <th
              onClick={() => handleHeaderClick("intent")}
              className="cursor-pointer select-none px-4 py-3 text-left font-semibold text-slate-900 hover:bg-slate-100"
            >
              Intent{getSortIndicator("intent")}
            </th>
            <th
              onClick={() => handleHeaderClick("confidence")}
              className="cursor-pointer select-none px-4 py-3 text-center font-semibold text-slate-900 hover:bg-slate-100"
            >
              Confidence{getSortIndicator("confidence")}
            </th>
            <th
              onClick={() => handleHeaderClick("decision")}
              className="cursor-pointer select-none px-4 py-3 text-left font-semibold text-slate-900 hover:bg-slate-100"
            >
              Decision{getSortIndicator("decision")}
            </th>
            <th
              onClick={() => handleHeaderClick("action")}
              className="cursor-pointer select-none px-4 py-3 text-left font-semibold text-slate-900 hover:bg-slate-100"
            >
              Action{getSortIndicator("action")}
            </th>
            <th
              onClick={() => handleHeaderClick("assigned_team")}
              className="cursor-pointer select-none px-4 py-3 text-left font-semibold text-slate-900 hover:bg-slate-100"
            >
              Team{getSortIndicator("assigned_team")}
            </th>
            <th
              onClick={() => handleHeaderClick("created_at")}
              className="cursor-pointer select-none px-4 py-3 text-left font-semibold text-slate-900 hover:bg-slate-100"
            >
              Created{getSortIndicator("created_at")}
            </th>
          </tr>
        </thead>
        <tbody>
          {messages.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
                No messages found
              </td>
            </tr>
          ) : (
            messages.map((message) => (
              <tr
                key={message.id}
                onClick={() => onRowClick?.(message)}
                className="border-b border-slate-200 hover:cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <td className="px-4 py-3 font-mono text-slate-900">{message.id}</td>
                <td className="px-4 py-3 text-slate-700 max-w-xs" title={message.message}>
                  {truncateText(message.message, 80)}
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium border ${intentTone(message.intent)}`}>
                    {message.intent}
                  </span>
                </td>
                <td className={`px-4 py-3 text-center font-semibold ${confidenceTone(message.confidence)}`}>
                  {message.confidence}%
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium border ${decisionTone(message.decision)}`}>
                    {message.decision}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium border whitespace-nowrap ${actionTone(message.action)}`}>
                    {message.action.replace("-", " ")}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-700 whitespace-nowrap">{message.assigned_team}</td>
                <td className="px-4 py-3 text-slate-700 whitespace-nowrap">{formatDate(message.created_at)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
