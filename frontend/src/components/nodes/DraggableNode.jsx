// draggableNode.js

import { useState } from "react";
import { useTranslation } from "react-i18next";

import { NODE_ICONS } from "../../config/nodeIcon";

export const DraggableNode = ({ type, label, color }) => {
    const [activeNode, setActiveNode] = useState("");
    const { t } = useTranslation();

    const onDragStart = (event, nodeType) => {
        const appData = { nodeType };
        event.target.style.cursor = "grabbing";
        event.dataTransfer.setData(
            "application/reactflow",
            JSON.stringify(appData),
        );
        event.dataTransfer.effectAllowed = "move";
        setActiveNode("active");
    };

    const Icon = NODE_ICONS[type];

    return (
        <div
            className={`
              ${activeNode && "bg-slate-700 ring-1 ring-white/10"}
              flex items-center gap-3 p-3 
              bg-slate-800/80 
              rounded-xl 
              hover:bg-slate-700 
              hover:scale-[1.02]
              transition-all ${color}`}
            onDragStart={(event) => onDragStart(event, type)}
            onDragEnd={(event) => {
                event.target.style.cursor = "grab";
                setActiveNode(false);
            }}
            draggable
        >
            <Icon size={18} />
            <span>{t(label)}</span>
        </div>
    );
};
