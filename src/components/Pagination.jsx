import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
} from "lucide-react";

const Pagination = ({
  totalRows,
  rowsPerPage,
  currentPage,
  totalPages,
  onRowsPerPageChange,
  onPageChange,
}) => {
  return (
    <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200 bg-white text-sm text-gray-600">
      {/* Row count */}
      <span className="font-medium">{totalRows} rows</span>

      {/* Right controls */}
      <div className="flex items-center gap-6">
        {/* Rows per page */}
        <div className="flex items-center gap-2">
          <span className="text-gray-500">Rows per page</span>
          <div className="relative">
            <select
              value={rowsPerPage}
              onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
              className="appearance-none border border-gray-300 rounded px-2.5 py-1 pr-6 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-[#4F46E5] cursor-pointer"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
            <ChevronDown
              size={12}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div>
        </div>

        {/* Page info */}
        <span className="text-gray-500">
          page {currentPage} of {totalPages}
        </span>

        {/* Navigation */}
        <div className="flex items-center gap-1">
          <PageBtn
            onClick={() => onPageChange(1)}
            disabled={currentPage === 1}
            icon={<ChevronsLeft size={14} />}
          />
          <PageBtn
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            icon={<ChevronLeft size={14} />}
          />
          <PageBtn
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            icon={<ChevronRight size={14} />}
          />
          <PageBtn
            onClick={() => onPageChange(totalPages)}
            disabled={currentPage === totalPages}
            icon={<ChevronsRight size={14} />}
          />
        </div>
      </div>
    </div>
  );
};

const PageBtn = ({ onClick, disabled, icon }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`w-7 h-7 flex items-center justify-center border border-gray-300 rounded transition-colors
      ${
        disabled
          ? "text-gray-300 cursor-not-allowed"
          : "text-gray-600 hover:bg-gray-100 cursor-pointer"
      }`}
  >
    {icon}
  </button>
);

export default Pagination;
