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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <div
        className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-12 sm:px-8 sm:py-16"
        style={{
          backgroundImage: `linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)`,
        }}
      >
        <div className="mx-auto max-w-7xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">Messages Dashboard</h1>
          <p className="text-slate-300 text-lg">
            View, filter, sort, and analyze all customer messages and interactions
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8 sm:py-12">
        {/* Toolbar */}
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-sm text-slate-600 font-medium">
              Showing{" "}
              <span className="font-bold text-slate-900">
                {filteredMessages.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}
              </span>{" "}
              -{" "}
              <span className="font-bold text-slate-900">
                {Math.min(currentPage * itemsPerPage, filteredMessages.length)}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-900">{filteredMessages.length}</span> results
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleExportCSV}
              disabled={filteredMessages.length === 0}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-all hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Export CSV
            </button>
            <button
              onClick={handleExportJSON}
              disabled={filteredMessages.length === 0}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-all hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Export JSON
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Filter Sidebar */}
          <div className="lg:col-span-1">
            <MessageFilterPanel
              onApplyFilters={handleApplyFilters}
              onReset={handleResetFilters}
              teams={uniqueTeams}
            />
          </div>

          {/* Table Area */}
          <div className="lg:col-span-3">
            {/* Items Per Page Selector */}
            <div className="mb-4 flex items-center gap-2">
              <label htmlFor="items-per-page" className="text-sm font-medium text-slate-700">
                Results per page:
              </label>
              <select
                id="items-per-page"
                value={itemsPerPage}
                onChange={(e) => handleChangeItemsPerPage(Number(e.target.value))}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
              >
                {ITEMS_PER_PAGE_OPTIONS.map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </div>

            {/* Table */}
            <MessagesTable
              messages={paginatedMessages}
              sortField={sortField}
              sortOrder={sortOrder}
              onSort={handleSort}
              onRowClick={handleRowClick}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2 sm:justify-between flex-wrap">
                <div className="text-sm text-slate-600">
                  Page <span className="font-bold text-slate-900">{currentPage}</span> of{" "}
                  <span className="font-bold text-slate-900">{totalPages}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 transition-all hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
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
                              ? "bg-slate-900 text-white"
                              : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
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
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 transition-all hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* Empty State */}
            {filteredMessages.length === 0 && (
              <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 py-12 text-center">
                <p className="text-slate-600">No messages found matching your filters.</p>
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
