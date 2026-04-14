import { useEffect, useRef, useState } from "react";
import { useUpdateNodeInternals } from "reactflow";
import { handleStyle, NODE_TYPES } from "../../config/nodeConfig";
import { BaseNode } from "./baseNode";

export const TextNode = ({ id, data, selected }) => {
    const [currText, setCurrText] = useState(data?.text || "{{input}}");
    const textareaRef = useRef(null);
    const updateNodeInternals = useUpdateNodeInternals();
    const prevVarCount = useRef(0);

    // Derived — no state needed
    const variables = [
        ...new Set(
            [...currText.matchAll(/{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g)].map(
                (m) => m[1],
            ),
        ),
    ];

    // ✅ Register initial handles on mount (handles "{{input}}" default value)
    useEffect(() => {
        setTimeout(() => updateNodeInternals(id), 0);
    }, [id, updateNodeInternals]);

    // ✅ Re-register only when variable COUNT changes, after DOM paints
    useEffect(() => {
        if (variables.length !== prevVarCount.current) {
            prevVarCount.current = variables.length;
            setTimeout(() => updateNodeInternals(id), 0);
        }
    }, [variables.length, id, updateNodeInternals]);

    const handleTextChange = (e) => {
        const el = textareaRef.current;
        if (el) {
            el.style.height = "auto";
            el.style.height = el.scrollHeight + "px";
        }
        setCurrText(e.target.value);
    };

    const nodeColor = NODE_TYPES.find((node) => node.type === data.nodeType);

    const dynamicHandles = {
        inputs: variables.map((variable, i) => ({
            id: `${id}-${variable}`,
            style: {
                ...handleStyle,
                top: `${((i + 1) / (variables.length + 1)) * 100}%`,
            },
        })),
        outputs: [{ style: { ...handleStyle }, id: `${id}-output` }],
    };

    return (
        <BaseNode
            id={id}
            data={data}
            selected={selected}
            title="Text"
            handles={dynamicHandles}
        >
            <div>
                <textarea
                    ref={textareaRef}
                    value={currText}
                    onChange={handleTextChange}
                    rows={3}
                    className={` w-full
  resize-none
  overflow-hidden
  border border-gray-300
  rounded-md
  px-2 py-1
  outline-none
  focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
  hover:border-gray-400
  transition-all duration-200${nodeColor.inputBorder} ${nodeColor.title}`}
                />
            </div>
        </BaseNode>
    );
};
