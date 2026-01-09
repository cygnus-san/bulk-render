export type BlockType = "heading" | "paragraph" | "list" | "table" | "section";

export interface BaseBlock {
  id: string;
  type: BlockType;
  parentId: string | null;
  depth: number;
  editable: boolean;
  children: string[];
}

export interface HeadingBlock extends BaseBlock {
  type: "heading";
  level: 1 | 2 | 3;
  content: string;
}

export interface ParagraphBlock extends BaseBlock {
  type: "paragraph";
  content: string;
}

export interface ListBlock extends BaseBlock {
  type: "list";
  ordered: boolean;
  items: string[];
}

export interface TableBlock extends BaseBlock {
  type: "table";
  headers: string[];
  rows: string[][];
}

export interface SectionBlock extends BaseBlock {
  type: "section";
}

export type Block =
  | HeadingBlock
  | ParagraphBlock
  | ListBlock
  | TableBlock
  | SectionBlock;

export interface Document {
  blocks: Record<string, Block>;
  rootChildren: string[];
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export type CommentsByBlock = Record<string, Comment[]>;
export type CommentCounts = Record<string, number>;

export type AIAction = "improve" | "formal" | "summarize" | "expand";

// Component prop types
export interface BlockProps {
  block: Block;
  onEdit: (blockId: string, newContent: string) => void;
  onComment: (blockId: string) => void;
  onAIAssist: (blockId: string) => void;
  commentCounts: CommentCounts;
}

export interface RowData {
  flatBlocks: string[];
  blocks: Record<string, Block>;
  onEdit: (blockId: string, newContent: string) => void;
  onComment: (blockId: string) => void;
  onAIAssist: (blockId: string) => void;
  commentCounts: CommentCounts;
}

export interface AIAssistPanelProps {
  blockId: string;
  blocks: Record<string, Block>;
  onApply: (blockId: string, newContent: string) => void;
  onClose: () => void;
}

export interface CommentPanelProps {
  blockId: string;
  comments: CommentsByBlock;
  onAddComment: (blockId: string, text: string) => void;
  onClose: () => void;
  blocks: Record<string, Block>;
}
