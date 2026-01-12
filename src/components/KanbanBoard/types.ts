export interface Card {
  id: string;
  title: string;
  columnId: string;
}

export interface Column {
  id: string;
  title: string;
}

export interface KanbanBoardProps {
  initialColumns?: Column[];
  initialCards?: Card[];
}
