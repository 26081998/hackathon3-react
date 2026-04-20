"use client";

import { useState, useMemo } from "react";
import { MessagesTable } from "@/components/messages-table";
import { MessageDetailModal } from "@/components/message-detail-modal";
import { MessageFilterPanel } from "@/components/message-filter-panel";
import { MessageRecord, SortField, SortOrder, FilterOptions } from "@/lib/message-types";
import {
  getAllMessages,
  filterAndSearch,
  sortMessages,
  getUniqueValues,
} from "@/lib/message-data";
import { exportToCSV, exportToJSON } from "@/lib/export-utils";

const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50];

export default function MessagesPage() {
  // State
  const [allMessages] = useState<MessageRecord[]>(getAllMessages());
  const [filters, setFilters] = useState<FilterOptions>({});
  const [viewMode, setViewMode] = useState<"table" | "list">("table");
  const [sortField, setSortField] = useState<SortField>("created_at");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedMessage, setSelectedMessage] = useState<MessageRecord | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Get unique team values for filter dropdown
  const uniqueTeams = useMemo(
    () => Array.from(new Set(allMessages.map((m) => m.assigned_team))).sort(),
    [allMessages]
  );

  // Filter and sort messages
  const filteredMessages = useMemo(() => {
    const filtered = filterAndSearch(allMessages, filters);
    return sortMessages(filtered, sortField, sortOrder);
  }, [allMessages, filters, sortField, sortOrder]);

  // Paginate messages
  const totalPages = Math.ceil(filteredMessages.length / itemsPerPage);
  const paginatedMessages = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredMessages.slice(start, end);
  }, [filteredMessages, currentPage, itemsPerPage]);

  // Handlers
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
    setCurrentPage(1);
  };

  const handleApplyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({});
    setCurrentPage(1);
  };

  const handleRowClick = (message: MessageRecord) => {
    setSelectedMessage(message);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setTimeout(() => setSelectedMessage(null), 300);
  };

  const handleExportCSV = () => {
    exportToCSV(filteredMessages, `messages-${new Date().toISOString().split("T")[0]}.csv`);
  };

  const handleExportJSON = () => {
    exportToJSON(filteredMessages, `messages-${new Date().toISOString().split("T")[0]}.json`);
  };

  const handleChangeItemsPerPage = (newCount: number) => {
    setItemsPerPage(newCount);
    setCurrentPage(1);
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto px-6 py-8 sm:px-8">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-blue-500 rounded"></div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">Messages Dashboard</h1>
                </div>
                <p className="text-slate-600">Manage and analyze all customer communications</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto px-6 py-8 sm:px-8">
        {/* Control Bar */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">
                <span className="text-slate-900 font-semibold">{filteredMessages.length}</span> {filteredMessages.length === 1 ? "result" : "results"} found
              </p>
              {filteredMessages.length > 0 && (
                <p className="text-xs text-slate-500 mt-1">
                  Showing{" "}
                  <span className="font-medium text-slate-700">
                    {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredMessages.length)}
                  </span>
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleExportCSV}
              disabled={filteredMessages.length === 0}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 3h2v2H3V3zm4 0h2v2H7V3zm4 0h2v2h-2V3zm4 0h2v2h-2V3zm4 0h2v2h-2V3zM3 7h2v2H3V7zm4 0h2v2H7V7zm4 0h2v2h-2V7zm4 0h2v2h-2V7zm4 0h2v2h-2V7zM3 11h2v2H3v-2zm4 0h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zM3 15h2v2H3v-2zm4 0h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zM3 19h2v2H3v-2zm4 0h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z" />
              </svg>
              CSV
            </button>
            <button
              onClick={handleExportJSON}
              disabled={filteredMessages.length === 0}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              JSON
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Filter Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <MessageFilterPanel
                onApplyFilters={handleApplyFilters}
                onReset={handleResetFilters}
                teams={uniqueTeams}
              />
            </div>
          </div>

          {/* Table Area */}
          <div className="lg:col-span-3">
            {/* Controls */}
            <div className="mb-6 flex items-center justify-between bg-white rounded-lg border border-slate-200 px-6 py-4">
              <label htmlFor="items-per-page" className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
                Results per page:
              </label>
              <select
                id="items-per-page"
                value={itemsPerPage}
                onChange={(e) => handleChangeItemsPerPage(Number(e.target.value))}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 pr-8 text-sm font-medium text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 appearance-none cursor-pointer bg-no-repeat bg-right"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23475569' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                  backgroundPosition: 'right 8px center',
                  backgroundSize: '16px',
                }}
              >
                {ITEMS_PER_PAGE_OPTIONS.map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <MessagesTable
                messages={paginatedMessages}
                sortField={sortField}
                sortOrder={sortOrder}
                onSort={handleSort}
                onRowClick={handleRowClick}
              />
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-between gap-4 bg-white rounded-lg border border-slate-200 px-6 py-4">
                <div className="text-sm text-slate-600 font-medium">
                  Page <span className="text-slate-900 font-semibold">{currentPage}</span> of{" "}
                  <span className="text-slate-900 font-semibold">{totalPages}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <div className="flex gap-1">
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      let pageNum: number;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                            currentPage === pageNum
                              ? "bg-blue-600 text-white"
                              : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-400"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Empty State */}
            {filteredMessages.length === 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 py-16 text-center">
                <div className="flex justify-center mb-4">
                  <div className="rounded-full bg-slate-200 p-4">
                    <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                    </svg>
                  </div>
                </div>
                <p className="text-slate-700 font-medium">No messages found</p>
                <p className="text-slate-600 text-sm mt-1">Try adjusting your filters to see results</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <MessageDetailModal message={selectedMessage} isOpen={isDetailOpen} onClose={handleCloseDetail} />
    </div>
  );
}
