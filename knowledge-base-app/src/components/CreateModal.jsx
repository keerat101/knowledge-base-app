import React, { useState } from "react";
import { X, ChevronDown } from "lucide-react";

const CreateModal = ({ onClose, onCreate }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    vectorStore: "Qdrant",
    llmEmbeddingModel: "text-embedding-ada-002",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) return;
    onCreate(formData);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-30 z-50"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="fixed top-0 right-0 h-full w-[480px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Create New Knowledge Base
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors mt-0.5"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name (Cannot be edited later)
              <span className="text-red-500 ml-0.5">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent transition"
            />
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
              rows={4}
              className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent transition resize-none"
            />
          </div>

          {/* Vector Store Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vector Store<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="relative">
              <select
                name="vectorStore"
                value={formData.vectorStore}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent transition bg-white"
              >
                <option>Qdrant</option>
                <option>Pinecone</option>
                <option>Weaviate</option>
                <option>Chroma</option>
              </select>
              <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
          </div>

          {/* LLM Embedding Model Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              LLM Embedding Model
              <span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="relative">
              <select
                name="llmEmbeddingModel"
                value={formData.llmEmbeddingModel}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent transition bg-white"
              >
                <option>text-embedding-ada-002</option>
                <option>text-embedding-3-small</option>
                <option>text-embedding-3-large</option>
              </select>
              <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium px-6 py-2.5 rounded-md transition-colors"
          >
            Create
          </button>
        </div>
      </div>
    </>
  );
};

export default CreateModal;
