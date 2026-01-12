import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Column, Card } from "./types";
import KanbanCard from "./KanbanCard";
import "./KanbanBoard.css";

interface KanbanColumnProps {
  column: Column;
  cards: Card[];
  onAddCard: () => void;
  onDeleteCard: (cardId: string) => void;
  onUpdateCardTitle: (cardId: string, newTitle: string) => void;
  newCardValue: string;
  onNewCardChange: (value: string) => void;
  onNewCardKeyPress: (e: React.KeyboardEvent) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  cards,
  onAddCard,
  onDeleteCard,
  onUpdateCardTitle,
  newCardValue,
  onNewCardChange,
  onNewCardKeyPress,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div className="kanban-column" ref={setNodeRef}>
      <div className="column-header">
        <h3>{column.title}</h3>
        <span className="card-count">{cards.length}</span>
      </div>

      <div className={`cards-container ${isOver ? "drag-over" : ""}`}>
        <SortableContext
          items={cards.map((card) => card.id)}
          strategy={verticalListSortingStrategy}
        >
          {cards.map((card) => (
            <KanbanCard
              key={card.id}
              card={card}
              onDeleteCard={onDeleteCard}
              onUpdateCardTitle={onUpdateCardTitle}
            />
          ))}
        </SortableContext>
      </div>

      <div className="add-card-section">
        <input
          type="text"
          placeholder="+ Add a card"
          value={newCardValue}
          onChange={(e) => onNewCardChange(e.target.value)}
          onKeyPress={onNewCardKeyPress}
          className="add-card-input"
        />
        <button onClick={onAddCard} className="add-card-button">
          Add
        </button>
      </div>
    </div>
  );
};

export default KanbanColumn;
