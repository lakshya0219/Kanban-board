import React, { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Column, Card } from "./types";
import KanbanColumn from "./KanbanColumn";
import KanbanCard from "./KanbanCard";
import "./KanbanBoard.css";

const initialColumns: Column[] = [
  { id: "todo", title: "Todo" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
];

const initialCards: Card[] = [
  { id: "1", title: "Design homepage", columnId: "todo" },
  { id: "2", title: "Implement API", columnId: "todo" },
  { id: "3", title: "Write tests", columnId: "in-progress" },
  { id: "4", title: "Fix login bug", columnId: "done" },
  { id: "5", title: "Update documentation", columnId: "todo" },
];

const KanbanBoard: React.FC = () => {
  const [columns] = useState<Column[]>(initialColumns);
  const [cards, setCards] = useState<Card[]>(initialCards);
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const [newCardInputs, setNewCardInputs] = useState<Record<string, string>>(
    {}
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const card = cards.find((c) => c.id === event.active.id);
    setActiveCard(card || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveCard(null);
      return;
    }

    const activeCard = cards.find((card) => card.id === active.id);

    if (!activeCard) return;

    // Moving within the same column
    if (activeCard.columnId === over.id) {
      const columnCards = cards.filter(
        (card) => card.columnId === activeCard.columnId
      );
      const oldIndex = columnCards.findIndex((card) => card.id === active.id);
      const newIndex = columnCards.findIndex((card) => card.id === over.id);

      if (oldIndex !== newIndex && newIndex >= 0) {
        const newOrder = arrayMove(columnCards, oldIndex, newIndex);
        const otherCards = cards.filter(
          (card) => card.columnId !== activeCard.columnId
        );
        setCards([...otherCards, ...newOrder]);
      }
    }
    // Moving to a different column
    else if (columns.some((col) => col.id === over.id)) {
      setCards(
        cards.map((card) =>
          card.id === active.id
            ? { ...card, columnId: over.id as string }
            : card
        )
      );
    }

    setActiveCard(null);
  };

  const addCard = (columnId: string) => {
    const inputValue = newCardInputs[columnId]?.trim();
    if (!inputValue) return;

    const newCard: Card = {
      id: `card-${Date.now()}`,
      title: inputValue,
      columnId,
    };

    setCards([...cards, newCard]);
    setNewCardInputs((prev) => ({ ...prev, [columnId]: "" }));
  };

  const deleteCard = (cardId: string) => {
    setCards(cards.filter((card) => card.id !== cardId));
  };

  const updateCardTitle = (cardId: string, newTitle: string) => {
    setCards(
      cards.map((card) =>
        card.id === cardId ? { ...card, title: newTitle } : card
      )
    );
  };

  const handleNewCardInputChange = (columnId: string, value: string) => {
    setNewCardInputs((prev) => ({ ...prev, [columnId]: value }));
  };

  const handleKeyPress = (e: React.KeyboardEvent, columnId: string) => {
    if (e.key === "Enter") {
      addCard(columnId);
    }
  };

  return (
    <div className="kanban-board">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="columns-container">
          {columns.map((column) => {
            const columnCards = cards.filter(
              (card) => card.columnId === column.id
            );

            return (
              <SortableContext
                key={column.id}
                items={columnCards.map((card) => card.id)}
                strategy={verticalListSortingStrategy}
              >
                <KanbanColumn
                  column={column}
                  cards={columnCards}
                  onAddCard={() => addCard(column.id)}
                  onDeleteCard={deleteCard}
                  onUpdateCardTitle={updateCardTitle}
                  newCardValue={newCardInputs[column.id] || ""}
                  onNewCardChange={(value) =>
                    handleNewCardInputChange(column.id, value)
                  }
                  onNewCardKeyPress={(e) => handleKeyPress(e, column.id)}
                />
              </SortableContext>
            );
          })}
        </div>

        <DragOverlay>
          {activeCard && (
            <KanbanCard
              card={activeCard}
              onDeleteCard={() => {}}
              onUpdateCardTitle={() => {}}
              isOverlay
            />
          )}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default KanbanBoard;
