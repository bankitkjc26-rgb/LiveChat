import React from "react";
import { Type, Heading1, Heading2, List, ListOrdered, Quote, Code, ChevronDown } from "lucide-react";
import { createPortal } from "react-dom";
import { BlockOptionsDropdownList } from "./BlockOptionsDropdownList";

const supportedBlockTypes = new Set(["paragraph", "quote", "code", "h1", "h2", "ul", "ol"]);

const blockTypeToBlockName = {
  code: "Code Block",
  h1: "Large Heading",
  h2: "Small Heading",
  h3: "Heading",
  h4: "Heading",
  h5: "Heading",
  ol: "Numbered List",
  paragraph: "Normal",
  quote: "Quote",
  ul: "Bulleted List",
};

interface BlockTypeSelectorProps {
  editor: any;
  blockType: string;
  toolbarRef: React.RefObject<HTMLDivElement | null>;
  showBlockOptionsDropDown: boolean;
  setShowBlockOptionsDropDown: (show: boolean) => void;
}

export function BlockTypeSelector({
  editor,
  blockType,
  toolbarRef,
  showBlockOptionsDropDown,
  setShowBlockOptionsDropDown,
}: BlockTypeSelectorProps) {
  if (!supportedBlockTypes.has(blockType)) {
    return null;
  }

  return (
    <>
      <button
        className="flex cursor-pointer items-center gap-2 rounded-md border-0 bg-transparent px-3 py-2 text-sm transition-all hover:bg-white hover:shadow-sm disabled:cursor-not-allowed"
        onClick={() => setShowBlockOptionsDropDown(!showBlockOptionsDropDown)}
        aria-label="Formatting Options"
      >
        <div className="flex h-4 w-4 items-center justify-center">
          {blockType === "paragraph" && <Type className="h-4 w-4 text-gray-600" />}
          {blockType === "h1" && <Heading1 className="h-4 w-4 text-gray-600" />}
          {blockType === "h2" && <Heading2 className="h-4 w-4 text-gray-600" />}
          {blockType === "ul" && <List className="h-4 w-4 text-gray-600" />}
          {blockType === "ol" && <ListOrdered className="h-4 w-4 text-gray-600" />}
          {blockType === "quote" && <Quote className="h-4 w-4 text-gray-600" />}
          {blockType === "code" && <Code className="h-4 w-4 text-gray-600" />}
        </div>
        <span className="text-sm text-gray-700">{blockTypeToBlockName[blockType]}</span>
        <ChevronDown className="h-3 w-3 text-gray-500" />
      </button>
      {showBlockOptionsDropDown &&
        createPortal(
          <BlockOptionsDropdownList
            editor={editor}
            blockType={blockType}
            toolbarRef={toolbarRef}
            setShowBlockOptionsDropDown={setShowBlockOptionsDropDown}
          />,
          document.body,
        )}
      <div className="mx-2 h-6 w-px bg-gray-200" />
    </>
  );
}
