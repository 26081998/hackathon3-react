"use client";

import { IntentType, DecisionType, ActionType, FilterOptions } from "@/lib/message-types";
import { useState } from "react";

interface MessageFilterPanelProps {
  onApplyFilters: (filters: FilterOptions) => void;
  onReset: () => void;
  teams: string[];
}

export function MessageFilterPanel({ onApplyFilters, onReset, teams }: MessageFilterPanelProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    query: "",
    intent: null,
    decision: null,
    action: null,
    team: null,
    dateFrom: "",
    dateTo: "",
  });

  const intents: IntentType[] = ["complaint", "inquiry", "feedback", "escalation"];
  const decisions: DecisionType[] = ["pending", "approved", "rejected"];
  const actions: ActionType[] = ["auto-resolve", "escalate", "manual-review"];

  const handleApply = () => {
    onApplyFilters(filters);
  };

  const handleReset = () => {
    setFilters({
      query: "",
      intent: null,
      decision: null,
      action: null,
      team: null,
      dateFrom: "",
      dateTo: "",
    });
    onReset();
  };

  return (
    <div className="flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-white p-6 shadow-md">
      <h3 className="text-lg font-semibold text-slate-900">Filters</h3>

      {/* Search */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Search</label>
        <input
          type="text"
          placeholder="Search messages, responses..."
          value={filters.query || ""}
          onChange={(e) => setFilters({ ...filters, query: e.target.value })}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder-slate-500 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
        />
      </div>

      {/* Intent */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Intent</label>
        <select
          value={filters.intent || ""}
          onChange={(e) => setFilters({ ...filters, intent: (e.target.value as IntentType) || null })}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
          
        >
          <option value="">All Intents</option>
          {intents.map((intent) => (
            <option key={intent} value={intent}>
              {intent.charAt(0).toUpperCase() + intent.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Decision */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Decision</label>
        <select
          value={filters.decision || ""}
          onChange={(e) => setFilters({ ...filters, decision: (e.target.value as DecisionType) || null })}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
        >
          <option value="">All Decisions</option>
          {decisions.map((decision) => (
            <option key={decision} value={decision}>
              {decision.charAt(0).toUpperCase() + decision.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Action */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Action</label>
        <select
          value={filters.action || ""}
          onChange={(e) => setFilters({ ...filters, action: (e.target.value as ActionType) || null })}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
        >
          <option value="">All Actions</option>
          {actions.map((action) => (
            <option key={action} value={action}>
              {action.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")}
            </option>
          ))}
        </select>
      </div>

      {/* Team */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Team</label>
        <select
          value={filters.team || ""}
          onChange={(e) => setFilters({ ...filters, team: e.target.value || null })}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
        >
          <option value="">All Teams</option>
          {teams.map((team) => (
            <option key={team} value={team}>
              {team}
            </option>
          ))}
        </select>
      </div>

      {/* Date From */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">From Date</label>
        <input
          type="date"
          value={filters.dateFrom || ""}
          onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
        />
      </div>

      {/* Date To */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">To Date</label>
        <input
          type="date"
          value={filters.dateTo || ""}
          onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <button
          onClick={handleApply}
          className="flex-1 rounded-full bg-emerald-600 py-2.5 font-semibold text-white transition-all hover:bg-emerald-700"
        >
          Apply
        </button>
        <button
          onClick={handleReset}
          className="flex-1 rounded-full border border-slate-300 bg-white py-2.5 font-semibold text-slate-900 transition-all hover:bg-slate-50"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
