import { useTranslation } from "react-i18next";
import { NODE_TYPES } from "../../config/nodeConfig";
import { Handle, Position } from "reactflow";
import { NODE_ICONS } from "../../config/nodeIcon";
export const BaseNode = ({ data, selected, title, children, handles }) => {
    const { t } = useTranslation();
    const nodeColor = NODE_TYPES.find((n) => n.type === data.nodeType);
    const Icon = NODE_ICONS[nodeColor.type];
    return (
        <div
            className={`min-w-[190px] rounded-xl border-2 shadow-md p-3 transition-all
      ${selected ? nodeColor.selected : nodeColor.bgColor} flex items-center gap-2 px-3 py-2 border-b rounded-t-xl
       flex-col transition-all duration-200 ease-in-out`}
        >
            {/* Render target handles (left side) */}
            {handles?.inputs?.map((h) => (
                <Handle
                    key={h.id}
                    {...h}
                    type="target"
                    position={Position.Left}
                />
            ))}

            {/* Header */}
            <div className={`flex ${nodeColor.inputBorder} items-center`}>
                <Icon size={12} className={`${nodeColor.title} mx-1`} />
                <span
                    className={`text-sm font-semibold uppercase tracking-widest ${nodeColor.title}`}
                >
                    {t(title)}
                </span>
            </div>

            {/* Body — passed as children */}
            <div className="mt-2">{children}</div>

            {/* Render source handles (right side) */}
            {handles?.outputs?.map((h) => (
                <Handle
                    key={h.id}
                    {...h}
                    type="source"
                    position={Position.Right}
                />
            ))}
        </div>
    );
};
