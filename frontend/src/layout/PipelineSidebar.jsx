import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "../components/language-switcher/lang-switcher";
import { NODE_TYPES } from "../config/nodeConfig";
import { DraggableNode } from "../components/nodes/DraggableNode";

export const PipelineSidebar = () => {
    const { t } = useTranslation();
    return (
        <div className="w-48 h-screen bg-slate-900 text-white p-4">
            <h2 className="text-lg font-semibold mb-4">{t("nodes")}</h2>
            <div className="space-y-3">
                {NODE_TYPES.map((node) => {
                    return (
                        <DraggableNode
                            color={node.textColor}
                            key={node.type}
                            type={node.type}
                            label={node.label}
                        />
                    );
                })}
            </div>
            {/* Bottom Language Switch */}
            <LanguageSwitcher />
        </div>
    );
};
