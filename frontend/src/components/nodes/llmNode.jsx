import { BaseNode } from "./baseNode";
import { NODE_TYPES, handleStyle } from "../../config/nodeConfig";

export const LLMNode = ({ id, data, selected }) => {
    const node = NODE_TYPES.find((node) => node.type === data.nodeType);
    return (
        <BaseNode
            id={id}
            data={data}
            selected={selected}
            title={node.type}
            handles={{
                inputs: [{ style: { ...handleStyle }, id: `${id}-input` }],
                outputs: [{ style: { ...handleStyle }, id: `${id}-output` }],
            }}
        >
            <span className={`text-xs block mb-1 ${node.title}`}>
                This is an LLM.
            </span>
        </BaseNode>
    );
};
