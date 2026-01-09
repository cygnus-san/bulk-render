import React, { useState } from "react";
import type { CommentPanelProps, Block, HeadingBlock } from "../../types";

const CommentPanel: React.FC<CommentPanelProps> = ({
  blockId,
  comments,
  onAddComment,
  onClose,
  blocks,
}) => {
  const [newComment, setNewComment] = useState("");
  const block = blocks[blockId];

  const handleSubmit = () => {
    if (newComment.trim()) {
      onAddComment(blockId, newComment);
      setNewComment("");
    }
  };

  const getBlockLabel = (block: Block): string => {
    if (block.type === "heading") {
      return (block as HeadingBlock).content;
    }
    return `${block.type} block`;
  };

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white border-l border-gray-300 shadow-lg overflow-y-auto z-50">
      <div className="sticky top-0 bg-white border-b border-gray-300 p-4 flex justify-between items-center">
        <h3 className="font-bold text-lg">Comments</h3>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
        >
          ×
        </button>
      </div>

      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <p className="text-sm text-gray-600 font-medium">Commenting on:</p>
        <p className="text-sm mt-1 truncate">{getBlockLabel(block)}</p>
      </div>

      <div className="p-4 space-y-4">
        {comments[blockId]?.map((comment) => (
          <div
            key={comment.id}
            className="bg-gray-50 rounded p-3 border border-gray-200"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-semibold text-sm">{comment.author}</span>
              <span className="text-xs text-gray-500">{comment.timestamp}</span>
            </div>
            <p className="text-sm text-gray-700">{comment.text}</p>
          </div>
        ))}

        <div className="mt-4">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="w-full border border-gray-300 rounded p-2 text-sm focus:border-blue-500 outline-none min-h-[80px]"
          />
          <button
            onClick={handleSubmit}
            className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 text-sm w-full"
          >
            Post Comment
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentPanel;
