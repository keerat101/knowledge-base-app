import React from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import KnowledgeBasePage from "./components/KnowledgeBasePage";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <Header />

      {/* Layout below header */}
      <div className="flex pt-14 min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 ml-[220px] flex flex-col min-h-[calc(100vh-56px)]">
          <KnowledgeBasePage />
        </main>
      </div>
    </div>
  );
}

export default App;
