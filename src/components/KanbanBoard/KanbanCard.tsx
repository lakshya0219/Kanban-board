import React, { useState, useRef } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card as CardType } from "./types";
import "./KanbanBoard.css";

interface KanbanCardProps {
  card: CardType;
  onDeleteCard: (cardId: string) => void;
  onUpdateCardTitle: (cardId: string, newTitle: string) => void;
  isOverlay?: boolean;
}

const KanbanCard: React.FC<KanbanCardProps> = ({
  card,
  onDeleteCard,
  onUpdateCardTitle,
  isOverlay = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(card.title);
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSave = () => {
    const trimmed = editedTitle.trim();
    if (trimmed) {
      onUpdateCardTitle(card.id, trimmed);
    } else {
      setEditedTitle(card.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setEditedTitle(card.title);
      setIsEditing(false);
    }
  };

  if (isOverlay) {
    return (
      <div className="kanban-card overlay">
        <div className="card-content">
          <div className="card-text">{card.title}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`kanban-card ${isDragging ? "dragging" : ""}`}
      {...attributes}
      {...listeners}
    >
      <div className="card-content">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="card-input"
            autoFocus
          />
        ) : (
          <div
            className="card-text"
            onClick={() => {
              setIsEditing(true);
              setTimeout(() => inputRef.current?.focus(), 0);
            }}
          >
            {card.title}
          </div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDeleteCard(card.id);
          }}
          className="delete-card-button"
          aria-label="Delete card"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default KanbanCard;
