import React from "react";
import KanbanBoard from "./components/KanbanBoard/KanbanBoard";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Kanban Board</h1>
        <p>Drag and drop cards between columns. Click to edit titles.</p>
      </header>
      <main>
        <KanbanBoard />
      </main>
    </div>
  );
}

export default App;
