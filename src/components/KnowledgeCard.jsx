import React, { useState } from "react";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";

const KnowledgeCard = ({ title, description, createdOn }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col justify-between min-h-[180px] hover:shadow-md transition-shadow relative">
      {/* Card Header */}
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-900 text-base">{title}</h3>
        <div className="relative">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-gray-400 hover:text-gray-600 p-1 rounded transition-colors"
          >
            <MoreVertical size={16} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-1 w-36 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1">
              <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                <Pencil size={14} />
                Edit
              </button>
              <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed flex-1">{description}</p>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <p className="text-gray-500 text-xs">
          Created On:{" "}
          <span className="font-semibold text-gray-700">{createdOn}</span>
        </p>
      </div>
    </div>
  );
};

export default KnowledgeCard;
