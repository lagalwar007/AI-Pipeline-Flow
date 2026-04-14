import { Handle, Position } from "reactflow";
import { BaseNode } from "./baseNode";
import { useStore } from "../../store";

export const ConditionalNode = ({ id, data, selected }) => {
    const updateNodeField = useStore((state) => state.updateNodeField);

    const handles = {
        inputs: [{ id: `${id}-input` }],
        outputs: [
            { id: `${id}-output-true`, label: "True" },
            { id: `${id}-output-false`, label: "False" },
        ],
    };

    return (
        <BaseNode
            id={id}
            data={data}
            selected={selected}
            title="conditional"
            handles={handles}
        >
            <div className="space-y-3 w-full">
                <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                        Condition
                    </label>
                    <input
                        type="text"
                        placeholder="e.g., value > 10"
                        value={data.condition || ""}
                        onChange={(e) =>
                            updateNodeField(id, "condition", e.target.value)
                        }
                        className="w-full px-2 py-1 text-xs border rounded bg-white"
                    />
                </div>
                <div className="flex gap-2 text-xs">
                    <div className="flex-1">
                        <span className="font-semibold text-green-700">
                            True
                        </span>
                    </div>
                    <div className="flex-1">
                        <span className="font-semibold text-red-700">
                            False
                        </span>
                    </div>
                </div>
            </div>
        </BaseNode>
    );
};
