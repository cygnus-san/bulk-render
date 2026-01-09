import type { Block, Document, BlockType } from "../types";

export const generateId = (): string =>
  `block_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const SAMPLE_COMPLIANCE_TOPICS: string[] = [
  "Data Privacy and Protection Requirements",
  "Information Security Standards",
  "Employee Conduct and Ethics",
  "Financial Reporting and Auditing",
  "Regulatory Compliance Framework",
  "Risk Assessment Procedures",
  "Incident Response Protocol",
  "Third-Party Vendor Management",
  "Document Retention Policy",
  "Anti-Corruption Measures",
];

export const SAMPLE_CONTENT: string[] = [
  "All personnel must adhere to the established guidelines for handling sensitive information.",
  "Regular audits shall be conducted quarterly to ensure compliance with regulatory requirements.",
  "Any violations of this policy must be reported immediately to the compliance officer.",
  "This section outlines the mandatory procedures for data classification and handling.",
  "Organizations must maintain comprehensive records of all compliance-related activities.",
  "Training programs must be completed by all employees within 30 days of hire.",
  "Access controls shall be reviewed and updated on a monthly basis.",
  "Incident reports must be filed within 24 hours of discovery of any potential breach.",
];

export const generateDocument = (numBlocks: number = 1000): Document => {
  const blocks: Record<string, Block> = {};
  const rootChildren: string[] = [];
  let blockCount = 0;

  const createBlock = (
    type: BlockType,
    parentId: string | null = null,
    depth: number = 0
  ): string | null => {
    if (blockCount >= numBlocks) return null;

    const id = generateId();
    blockCount++;

    const isEditable = Math.random() > 0.4; // 60% editable

    const baseBlock = {
      id,
      type,
      parentId,
      depth,
      editable: isEditable,
      children: [],
    };

    // Add type-specific content
    if (type === "heading") {
      const headingBlock = {
        ...baseBlock,
        type: "heading" as const,
        level: Math.min(depth + 1, 3) as 1 | 2 | 3,
        content:
          SAMPLE_COMPLIANCE_TOPICS[
            Math.floor(Math.random() * SAMPLE_COMPLIANCE_TOPICS.length)
          ],
      };
      blocks[id] = headingBlock;
    } else if (type === "paragraph") {
      const paragraphBlock = {
        ...baseBlock,
        type: "paragraph" as const,
        content:
          SAMPLE_CONTENT[Math.floor(Math.random() * SAMPLE_CONTENT.length)],
      };
      blocks[id] = paragraphBlock;
    } else if (type === "list") {
      const listBlock = {
        ...baseBlock,
        type: "list" as const,
        ordered: Math.random() > 0.5,
        items: Array.from(
          { length: 3 + Math.floor(Math.random() * 3) },
          (_, i) =>
            `Item ${i + 1}: ${
              SAMPLE_CONTENT[Math.floor(Math.random() * SAMPLE_CONTENT.length)]
            }`
        ),
      };
      blocks[id] = listBlock;
    } else if (type === "table") {
      const tableBlock = {
        ...baseBlock,
        type: "table" as const,
        headers: ["Requirement", "Status", "Owner", "Due Date"],
        rows: Array.from({ length: 3 }, (_, i) => [
          `REQ-${1000 + i}`,
          ["Pending", "In Progress", "Complete"][Math.floor(Math.random() * 3)],
          ["Legal", "IT", "HR", "Finance"][Math.floor(Math.random() * 4)],
          `2025-${String(Math.floor(Math.random() * 12) + 1).padStart(
            2,
            "0"
          )}-15`,
        ]),
      };
      blocks[id] = tableBlock;
    } else if (type === "section") {
      const sectionBlock = {
        ...baseBlock,
        type: "section" as const,
      };
      blocks[id] = sectionBlock;
    }

    return id;
  };

  // Generate hierarchical structure
  while (blockCount < numBlocks) {
    const sectionId = createBlock("section", null, 0);
    if (!sectionId) break;
    rootChildren.push(sectionId);

    const headingId = createBlock("heading", sectionId, 1);
    if (headingId) blocks[sectionId].children.push(headingId);

    const sectionSize = 3 + Math.floor(Math.random() * 6);
    for (let i = 0; i < sectionSize && blockCount < numBlocks; i++) {
      const types: BlockType[] = ["paragraph", "paragraph", "list", "table"];
      const type = types[Math.floor(Math.random() * types.length)];
      const blockId = createBlock(type, sectionId, 1);
      if (blockId) blocks[sectionId].children.push(blockId);
    }
  }

  return { blocks, rootChildren };
};
