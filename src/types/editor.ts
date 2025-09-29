export interface EditorState {
  selectedComponent?: string;
  selectedSection?: string;
  isDragging: boolean;
  dragOverSection?: string;
}

export interface ComponentMove {
  componentId: string;
  fromSectionId: string;
  toSectionId: string;
  newOrder: number;
}

export interface SectionReorder {
  sectionId: string;
  newOrder: number;
}

export interface DragState {
  isDragging: boolean;
  draggedComponent?: string;
  draggedSection?: string;
  dropTarget?: string;
}

export interface EditorActions {
  selectComponent: (id: string) => void;
  selectSection: (id: string) => void;
  startDrag: (componentId: string) => void;
  endDrag: () => void;
}

export interface EditorContext {
  state: EditorState;
  actions: EditorActions;
}
