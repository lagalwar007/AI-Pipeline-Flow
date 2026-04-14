// inputNode.js

import { useState } from "react";
import { NODE_TYPES, handleStyle } from "../../config/nodeConfig";
import { BaseNode } from "./baseNode";
import { useTranslation } from "react-i18next";

export const InputNode = ({ id, data, selected }) => {
    const { t } = useTranslation();
    const [currName, setCurrName] = useState(
        data?.inputName || id.replace("customInput-", "input_"),
    );
    const [inputType, setInputType] = useState(data.inputType || "Text");

    const { title, inputBorder, label } = NODE_TYPES.find(
        (node) => node.type === data.nodeType,
    );

    const handleNameChange = (e) => {
        setCurrName(e.target.value);
    };

    const handleTypeChange = (e) => {
        setInputType(e.target.value);
    };

    return (
        <BaseNode
            id={id}
            data={data}
            selected={selected}
            title={label}
            handles={{
                inputs: [{ style: { ...handleStyle }, id: `${id}-input` }],
                outputs: [{ style: { ...handleStyle }, id: `${id}-output` }],
            }}
        >
            <div>
                <label className={`block text-xs mb-1 ${title}`}>
                    {t("name")}
                </label>
                <input
                    type="text"
                    value={currName}
                    onChange={handleNameChange}
                    className={`w-full border rounded px-2 py-1 mb-2   outline-none
  focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${inputBorder} ${title}`}
                />
                <label className={`block text-xs mb-1 ${title}`}>
                    {t("type")}
                </label>
                <select
                    value={inputType}
                    className={`w-full border rounded px-2 py-1 mb-2   outline-none
  focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${inputBorder} ${title}`}
                    onChange={handleTypeChange}
                >
                    <option value="Text">Text</option>
                    <option value="File">File</option>
                </select>
            </div>
        </BaseNode>
    );
};
