// outputNode.js

import { useState } from "react";
import { handleStyle, NODE_TYPES } from "../../config/nodeConfig";
import { BaseNode } from "./baseNode";
import { useTranslation } from "react-i18next";

export const OutputNode = ({ id, data, selected }) => {
    const { t } = useTranslation();
    const [currName, setCurrName] = useState(
        data?.outputName || id.replace("customOutput-", "output_"),
    );
    const [outputType, setOutputType] = useState(data.outputType || "Text");

    const handleNameChange = (e) => {
        setCurrName(e.target.value);
    };

    const handleTypeChange = (e) => {
        setOutputType(e.target.value);
    };

    const node = NODE_TYPES.find((node) => node.type === data.nodeType);

    return (
        <BaseNode
            id={id}
            data={data}
            selected={selected}
            title={node.label}
            handles={{
                inputs: [
                    { style: { ...handleStyle }, id: `${id}-input-${id}` },
                ],
                outputs: [{ style: { ...handleStyle }, id: `${id}-output` }],
            }}
        >
            <div>
                <label className={`block text-xs mb-1 ${node.title}`}>
                    {t("name")}
                    <input
                        type="text"
                        value={currName}
                        onChange={handleNameChange}
                        className={`w-full border rounded px-2 py-1 mb-2   outline-none
  focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${node.inputBorder} ${node.title}`}
                    />
                </label>
                <label className={`block text-xs mb-1 ${node.title}`}>
                    {t("name")}
                    <select
                        value={outputType}
                        onChange={handleTypeChange}
                        className={`w-full border rounded px-2 py-1 mb-2   outline-none
  focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${node.inputBorder} ${node.title}`}
                    >
                        <option value="Text">Text</option>
                        <option value="File">Image</option>
                    </select>
                </label>
            </div>
        </BaseNode>
    );
};
