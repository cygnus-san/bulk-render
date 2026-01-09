import React, { useState, memo } from "react";
import type { BlockProps } from "../../types";

const Block = memo<BlockProps>(
  ({ block, onEdit, onComment, onAIAssist, commentCounts }) => {
    const [isHovered, setIsHovered] = useState(false);
    const commentCount = commentCounts[block.id] || 0;

    const handleContentChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      onEdit(block.id, e.target.value);
    };

    const renderContent = () => {
      if (block.type === "heading") {
        const Tag = `h${block.level}` as "h1" | "h2" | "h3";
        return block.editable ? (
          <input
            type="text"
            value={block.content}
            onChange={handleContentChange}
            className="w-full bg-transparent border-b border-gray-300 focus:border-blue-500 outline-none text-2xl font-bold py-2"
          />
        ) : (
          <Tag className="text-2xl font-bold py-2">{block.content}</Tag>
        );
      }

      if (block.type === "paragraph") {
        return block.editable ? (
          <textarea
            value={block.content}
            onChange={handleContentChange}
            className="w-full bg-transparent border border-gray-300 rounded p-2 focus:border-blue-500 outline-none min-h-[60px] resize-none"
          />
        ) : (
          <p className="py-2 text-gray-700">{block.content}</p>
        );
      }

      if (block.type === "list") {
        const Tag = block.ordered ? "ol" : "ul";
        const listClass = block.ordered ? "list-decimal" : "list-disc";
        return (
          <Tag className={`${listClass} pl-6 py-2 space-y-1`}>
            {block.items.map((item, i) => (
              <li key={i} className="text-gray-700">
                {item}
              </li>
            ))}
          </Tag>
        );
      }

      if (block.type === "table") {
        return (
          <div className="overflow-x-auto py-2">
            <table className="min-w-full border border-gray-300 text-sm">
              <thead className="bg-gray-100">
                <tr>
                  {block.headers.map((h, i) => (
                    <th
                      key={i}
                      className="border border-gray-300 px-3 py-2 text-left font-semibold"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    {row.map((cell, j) => (
                      <td key={j} className="border border-gray-300 px-3 py-2">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      return null;
    };

    return (
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative group py-1 px-4 hover:bg-gray-50 transition-colors"
        style={{ paddingLeft: `${block.depth * 24 + 16}px` }}
      >
        {renderContent()}

        {isHovered && (
          <div className="absolute right-4 top-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {!block.editable && (
              <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded">
                🔒 Read-only
              </span>
            )}
            {block.editable && (
              <button
                onClick={() => onAIAssist(block.id)}
                className="text-xs bg-purple-500 text-white px-2 py-1 rounded hover:bg-purple-600"
              >
                ✨ AI
              </button>
            )}
            {commentCount > 0 && (
              <button
                onClick={() => onComment(block.id)}
                className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
              >
                💬 {commentCount}
              </button>
            )}
            <button
              onClick={() => onComment(block.id)}
              className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
            >
              Comment
            </button>
          </div>
        )}
      </div>
    );
  }
);

Block.displayName = "Block";

export default Block;
