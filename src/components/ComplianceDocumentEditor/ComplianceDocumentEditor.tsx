import { useState, useMemo, useCallback } from "react";
import { List, useDynamicRowHeight } from "react-window";
import type {
  Document,
  CommentsByBlock,
  CommentCounts,
  Comment,
  RowData,
} from "../../types";
import { generateDocument, generateId } from "../../utils/document";
import BlockRow from "../BlockRow/BlockRow";
import AIAssistPanel from "../AIAssistPanel/AIAssistPanel";
import CommentPanel from "../CommentPanel/CommentPanel";

export default function ComplianceDocumentEditor() {
  const [docSize, setDocSize] = useState(1000);
  const [document, setDocument] = useState<Document>(() =>
    generateDocument(docSize)
  );
  const [comments, setComments] = useState<CommentsByBlock>({});
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [aiAssistBlockId, setAIAssistBlockId] = useState<string | null>(null);
  const [updateHistory, setUpdateHistory] = useState<
    { blockId: string; from: any; to: any; time: Date }[]
  >([]);

  // Use dynamic row height hook from react-window
  const dynamicRowHeight = useDynamicRowHeight({
    defaultRowHeight: 120,
    key: document.rootChildren.join(","), // Reset when document changes
  });

  // Flatten document for virtualization
  const flatBlocks = useMemo(() => {
    const flatten = (
      blockIds: string[],
      blocks: Document["blocks"]
    ): string[] => {
      const result: string[] = [];
      blockIds.forEach((id) => {
        result.push(id);
        if (blocks[id]?.children?.length > 0) {
          result.push(...flatten(blocks[id].children, blocks));
        }
      });
      return result;
    };
    return flatten(document.rootChildren, document.blocks);
  }, [document]);

  console.log(document, selectedBlockId);

  // Calculate comment counts
  const commentCounts = useMemo(() => {
    const counts: CommentCounts = {};
    Object.keys(comments).forEach((blockId) => {
      counts[blockId] = comments[blockId].length;
    });
    return counts;
  }, [comments]);

  const handleEdit = useCallback((blockId: string, newContent: string) => {
    setDocument((prev) => {
      const block = prev.blocks[blockId];
      if (block.type === "heading" || block.type === "paragraph") {
        setUpdateHistory((prev) => [
          ...prev,
          {
            blockId,
            from: block,
            to: {
              ...block,
              content: newContent,
            },
            time: new Date(),
          },
        ]);
        return {
          ...prev,
          blocks: {
            ...prev.blocks,
            [blockId]: {
              ...block,
              content: newContent,
            },
          },
        };
      }
      return prev;
    });
  }, []);

  const handleUndo = () => {
    const lastBlock = updateHistory[updateHistory.length - 1];

    setDocument((prev) => ({
      ...prev,
      blocks: {
        ...prev.blocks,
        [lastBlock.blockId]: lastBlock.from as any,
      },
    }));

    setUpdateHistory(updateHistory.slice(0, updateHistory.length - 1));
  };

  const handleAddComment = useCallback((blockId: string, text: string) => {
    const newComment: Comment = {
      id: generateId(),
      author: "You",
      text,
      timestamp: new Date().toLocaleString(),
    };

    setComments((prev) => ({
      ...prev,
      [blockId]: [...(prev[blockId] || []), newComment],
    }));
  }, []);

  const handleRegenerate = () => {
    setDocument(generateDocument(docSize));
    setComments({});
    setSelectedBlockId(null);
    setAIAssistBlockId(null);
  };

  // Row props for react-window List
  const rowProps: RowData = useMemo(
    () => ({
      flatBlocks,
      blocks: document.blocks,
      onEdit: handleEdit,
      onComment: (id: string) => setSelectedBlockId(id),
      onAIAssist: (id: string) => setAIAssistBlockId(id),
      commentCounts,
    }),
    [flatBlocks, document.blocks, handleEdit, commentCounts]
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-300 px-6 py-4 sticky top-0 z-40 shadow-sm">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Compliance Document Editor
          </h1>
          <div className="flex gap-4 items-center">
            <label className="text-sm text-gray-600">
              Document Size:
              <input
                type="number"
                value={docSize}
                onChange={(e) => setDocSize(parseInt(e.target.value) || 1000)}
                className="ml-2 w-24 border border-gray-300 rounded px-2 py-1"
                min={100}
                max={50000}
                step={100}
              />
            </label>
            <button
              onClick={handleRegenerate}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 text-sm"
            >
              Generate New Document
            </button>
            <button
              onClick={handleUndo}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 text-sm"
            >
              Undo{" "}
            </button>
            <div className="text-sm text-gray-600">
              {flatBlocks.length.toLocaleString()} blocks
            </div>
          </div>
        </div>
      </div>

      {/* Document with React-Window List */}
      <div className="max-w-6xl mx-auto bg-white shadow-lg my-6">
        <List
          rowComponent={BlockRow}
          rowCount={flatBlocks.length}
          rowHeight={dynamicRowHeight}
          rowProps={rowProps}
          style={{ height: 800 }}
          overscanCount={5}
        />
      </div>

      {/* AI Assist Panel */}
      {aiAssistBlockId && (
        <AIAssistPanel
          blockId={aiAssistBlockId}
          blocks={document.blocks}
          onApply={handleEdit}
          onClose={() => setAIAssistBlockId(null)}
        />
      )}

      {/* Comment Panel */}
      {selectedBlockId && (
        <CommentPanel
          blockId={selectedBlockId}
          comments={comments}
          onAddComment={handleAddComment}
          onClose={() => setSelectedBlockId(null)}
          blocks={document.blocks}
        />
      )}
    </div>
  );
}
