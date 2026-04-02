import React, { useState } from "react";
import { Search, Plus } from "lucide-react";
import KnowledgeCard from "./KnowledgeCard";
import CreateModal from "./CreateModal";
import Pagination from "./Pagination";

const INITIAL_CARDS = [
  {
    id: 1,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 2,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 3,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 4,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 5,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
  {
    id: 6,
    title: "Test",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    createdOn: "14/07/2025",
  },
];

const KnowledgeBasePage = () => {
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCards = cards.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filteredCards.length / rowsPerPage));

  const handleCreate = (formData) => {
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2, "0")}/${String(
      today.getMonth() + 1
    ).padStart(2, "0")}/${today.getFullYear()}`;

    setCards((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        title: formData.name,
        description:
          formData.description ||
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
        createdOn: dateStr,
      },
    ]);
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Page Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-semibold text-gray-900">Knowledge Base</h1>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent w-48 transition"
            />
          </div>

          {/* Create New Button */}
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
          >
            <Plus size={16} />
            Create New
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="flex-1 px-6 pb-4">
        {filteredCards.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-3">
              <Search size={24} className="text-gray-300" />
            </div>
            <p className="text-sm">No Knowledge Bases Found</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {filteredCards.map((card) => (
              <KnowledgeCard
                key={card.id}
                title={card.title}
                description={card.description}
                createdOn={card.createdOn}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="mt-auto">
        <Pagination
          totalRows={filteredCards.length}
          rowsPerPage={rowsPerPage}
          currentPage={currentPage}
          totalPages={totalPages}
          onRowsPerPageChange={(val) => {
            setRowsPerPage(val);
            setCurrentPage(1);
          }}
          onPageChange={(page) =>
            setCurrentPage(Math.max(1, Math.min(page, totalPages)))
          }
        />
      </div>

      {/* Create Modal */}
      {showModal && (
        <CreateModal
          onClose={() => setShowModal(false)}
          onCreate={handleCreate}
        />
      )}
    </div>
  );
};

export default KnowledgeBasePage;
