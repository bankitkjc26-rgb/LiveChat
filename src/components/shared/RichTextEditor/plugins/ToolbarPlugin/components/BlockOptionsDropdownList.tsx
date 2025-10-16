import React, { useEffect, useRef } from "react";
import { Type, Heading1, Heading2, List, ListOrdered, Quote, Code } from "lucide-react";
import { $getSelection, $isRangeSelection, $createParagraphNode } from "lexical";
import { $wrapNodes } from "@lexical/selection";
import { INSERT_ORDERED_LIST_COMMAND, INSERT_UNORDERED_LIST_COMMAND, REMOVE_LIST_COMMAND } from "@lexical/list";
import { $createHeadingNode, $createQuoteNode } from "@lexical/rich-text";
import { $createCodeNode } from "@lexical/code";

interface BlockOptionsDropdownListProps {
  editor: any;
  blockType: string;
  toolbarRef: React.RefObject<HTMLDivElement | null>;
  setShowBlockOptionsDropDown: (show: boolean) => void;
}

export function BlockOptionsDropdownList({
  editor,
  blockType,
  toolbarRef,
  setShowBlockOptionsDropDown,
}: BlockOptionsDropdownListProps) {
  const dropDownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const toolbar = toolbarRef.current;
    const dropDown = dropDownRef.current;

    if (toolbar && dropDown) {
      const { top, left } = toolbar.getBoundingClientRect();
      dropDown.style.top = `${top + 40}px`;
      dropDown.style.left = `${left}px`;
    }
  }, [dropDownRef, toolbarRef]);

  useEffect(() => {
    const dropDown = dropDownRef.current;
    const toolbar = toolbarRef.current;

    if (dropDown && toolbar) {
      const handle = (event: MouseEvent) => {
        const target = event.target as Node;

        if (!dropDown.contains(target) && !toolbar.contains(target)) {
          setShowBlockOptionsDropDown(false);
        }
      };
      document.addEventListener("click", handle);

      return () => {
        document.removeEventListener("click", handle);
      };
    }
  }, [dropDownRef, setShowBlockOptionsDropDown, toolbarRef]);

  const formatParagraph = () => {
    if (blockType !== "paragraph") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createParagraphNode());
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatLargeHeading = () => {
    if (blockType !== "h1") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createHeadingNode("h1"));
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatSmallHeading = () => {
    if (blockType !== "h2") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createHeadingNode("h2"));
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatBulletList = () => {
    if (blockType !== "ul") {
      editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND);
    } else {
      editor.dispatchCommand(REMOVE_LIST_COMMAND);
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatNumberedList = () => {
    if (blockType !== "ol") {
      editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND);
    } else {
      editor.dispatchCommand(REMOVE_LIST_COMMAND);
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatQuote = () => {
    if (blockType !== "quote") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createQuoteNode());
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  const formatCode = () => {
    if (blockType !== "code") {
      editor.update(() => {
        const selection = $getSelection();

        if ($isRangeSelection(selection)) {
          $wrapNodes(selection, () => $createCodeNode());
        }
      });
    }
    setShowBlockOptionsDropDown(false);
  };

  return (
    <div
      className="absolute z-50 block min-h-10 min-w-48 rounded-lg border border-gray-200 bg-white shadow-xl"
      ref={dropDownRef}
    >
      <button
        className="mx-2 flex w-full flex-shrink-0 cursor-pointer items-center justify-between rounded-lg border-0 bg-white py-2.5 text-sm leading-4 text-gray-900 transition-colors first:mt-2 last:mb-2 hover:bg-gray-50"
        onClick={formatParagraph}
      >
        <div className="flex items-center">
          <Type className="mr-3 h-4 w-4 text-gray-600" />
          <span className="flex flex-grow leading-5">Bình thường</span>
        </div>
        {blockType === "paragraph" && <div className="h-2 w-2 rounded-full bg-blue-500" />}
      </button>
      <button
        className="mx-2 flex w-full flex-shrink-0 cursor-pointer items-center justify-between rounded-lg border-0 bg-white py-2.5 text-sm leading-4 text-gray-900 transition-colors first:mt-2 last:mb-2 hover:bg-gray-50"
        onClick={formatLargeHeading}
      >
        <div className="flex items-center">
          <Heading1 className="mr-3 h-4 w-4 text-gray-600" />
          <span className="flex flex-grow leading-5">Tiêu đề lớn</span>
        </div>
        {blockType === "h1" && <div className="h-2 w-2 rounded-full bg-blue-500" />}
      </button>
      <button
        className="mx-2 flex w-full flex-shrink-0 cursor-pointer items-center justify-between rounded-lg border-0 bg-white py-2.5 text-sm leading-4 text-gray-900 transition-colors first:mt-2 last:mb-2 hover:bg-gray-50"
        onClick={formatSmallHeading}
      >
        <div className="flex items-center">
          <Heading2 className="mr-3 h-4 w-4 text-gray-600" />
          <span className="flex flex-grow leading-5">Tiêu đề nhỏ</span>
        </div>
        {blockType === "h2" && <div className="h-2 w-2 rounded-full bg-blue-500" />}
      </button>
      <button
        className="mx-2 flex w-full flex-shrink-0 cursor-pointer items-center justify-between rounded-lg border-0 bg-white py-2.5 text-sm leading-4 text-gray-900 transition-colors first:mt-2 last:mb-2 hover:bg-gray-50"
        onClick={formatBulletList}
      >
        <div className="flex items-center">
          <List className="mr-3 h-4 w-4 text-gray-600" />
          <span className="flex flex-grow leading-5">Danh sách dấu đầu dòng</span>
        </div>
        {blockType === "ul" && <div className="h-2 w-2 rounded-full bg-blue-500" />}
      </button>
      <button
        className="mx-2 flex w-full flex-shrink-0 cursor-pointer items-center justify-between rounded-lg border-0 bg-white py-2.5 text-sm leading-4 text-gray-900 transition-colors first:mt-2 last:mb-2 hover:bg-gray-50"
        onClick={formatNumberedList}
      >
        <div className="flex items-center">
          <ListOrdered className="mr-3 h-4 w-4 text-gray-600" />
          <span className="flex flex-grow leading-5">Danh sách đánh số</span>
        </div>
        {blockType === "ol" && <div className="h-2 w-2 rounded-full bg-blue-500" />}
      </button>
      <button
        className="mx-2 flex w-full flex-shrink-0 cursor-pointer items-center justify-between rounded-lg border-0 bg-white py-2.5 text-sm leading-4 text-gray-900 transition-colors first:mt-2 last:mb-2 hover:bg-gray-50"
        onClick={formatQuote}
      >
        <div className="flex items-center">
          <Quote className="mr-3 h-4 w-4 text-gray-600" />
          <span className="flex flex-grow leading-5">Trích dẫn</span>
        </div>
        {blockType === "quote" && <div className="h-2 w-2 rounded-full bg-blue-500" />}
      </button>
      <button
        className="mx-2 flex w-full flex-shrink-0 cursor-pointer items-center justify-between rounded-lg border-0 bg-white py-2.5 text-sm leading-4 text-gray-900 transition-colors first:mt-2 last:mb-2 hover:bg-gray-50"
        onClick={formatCode}
      >
        <div className="flex items-center">
          <Code className="mr-3 h-4 w-4 text-gray-600" />
          <span className="flex flex-grow leading-5">Khối mã</span>
        </div>
        {blockType === "code" && <div className="h-2 w-2 rounded-full bg-blue-500" />}
      </button>
    </div>
  );
}
