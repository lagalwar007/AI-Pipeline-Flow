import { Handle, Position } from "reactflow";
import { BaseNode } from "./baseNode";
import { useStore } from "../../store";

export const LoopNode = ({ id, data, selected }) => {
    const updateNodeField = useStore((state) => state.updateNodeField);

    const handles = {
        inputs: [{ id: `${id}-input` }],
        outputs: [{ id: `${id}-output` }],
    };

    return (
        <BaseNode
            id={id}
            data={data}
            selected={selected}
            title="loop"
            handles={handles}
        >
            <div className="space-y-3 w-full">
                <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                        Iterate Over
                    </label>
                    <input
                        type="text"
                        placeholder="e.g., items"
                        value={data.iterateOver || ""}
                        onChange={(e) =>
                            updateNodeField(id, "iterateOver", e.target.value)
                        }
                        className="w-full px-2 py-1 text-xs border rounded bg-white"
                    />
                </div>
                <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                        Item Variable
                    </label>
                    <input
                        type="text"
                        placeholder="e.g., item"
                        value={data.itemVariable || ""}
                        onChange={(e) =>
                            updateNodeField(id, "itemVariable", e.target.value)
                        }
                        className="w-full px-2 py-1 text-xs border rounded bg-white"
                    />
                </div>
            </div>
        </BaseNode>
    );
};
