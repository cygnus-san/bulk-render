import type { RowComponentProps } from "react-window";
import type { RowData } from "../../types";
import Block from "../Block/Block";

function BlockRow({
  index,
  style,
  ariaAttributes,
  ...rowProps
}: RowComponentProps<RowData>) {
  const { flatBlocks, blocks, onEdit, onComment, onAIAssist, commentCounts } =
    rowProps;
  const blockId = flatBlocks[index];
  const block = blocks[blockId];

  return (
    <div style={style} {...ariaAttributes}>
      <Block
        block={block}
        onEdit={onEdit}
        onComment={onComment}
        onAIAssist={onAIAssist}
        commentCounts={commentCounts}
      />
    </div>
  );
}

export default BlockRow;
