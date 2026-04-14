import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Save, Upload, Play, History } from "lucide-react";
import { useStore } from "../store";
import { toast } from "sonner";
import { executePipeline as executePipelineAPI } from "../services/pipelineService";
import { PipelineManagerModal } from "./PipelineManagerModal";
import { ExecutionLogsPanel } from "./ExecutionLogsPanel";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
    nodes: state.nodes,
    currentPipelineId: state.currentPipelineId,
    setExecutionLogs: state.setExecutionLogs,
    setIsExecuting: state.setIsExecuting,
});

export const PipelineToolbar = () => {
    const { t } = useTranslation();
    const [showManager, setShowManager] = useState(false);
    const [showLogs, setShowLogs] = useState(false);
    const [executing, setExecuting] = useState(false);

    const { nodes, currentPipelineId, setExecutionLogs, setIsExecuting } =
        useStore(selector, shallow);

    const handleExecute = async () => {
        if (!currentPipelineId) {
            toast.error(t("savePipelineFirst") || "Please save pipeline first");
            return;
        }

        if (nodes.length === 0) {
            toast.error(t("addNodesFirst") || "Add nodes to pipeline first");
            return;
        }

        try {
            setExecuting(true);
            setIsExecuting(true);
            const logs = await executePipelineAPI(currentPipelineId);
            setExecutionLogs(logs);
            setShowLogs(true);
            toast.success(t("executionComplete") || "Execution complete");
        } catch (error) {
            toast.error(t("executionFailed") || "Execution failed");
            console.error(error);
        } finally {
            setExecuting(false);
            setIsExecuting(false);
        }
    };

    return (
        <>
            <div className="absolute bottom-6 left-36 flex gap-2 z-40">
                {/* Save/Load Button */}
                <button
                    onClick={() => setShowManager(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition-all hover:scale-105"
                    title={t("managePipelines") || "Manage Pipelines"}
                >
                    <Save size={18} />
                    <span className="text-sm font-semibold">
                        {t("saveLoad") || "Save/Load"}
                    </span>
                </button>

                {/* Execute Button */}
                <button
                    onClick={handleExecute}
                    disabled={executing || nodes.length === 0}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl shadow-lg hover:bg-green-700 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    title={t("executePipeline") || "Execute Pipeline"}
                >
                    <Play size={18} />
                    <span className="text-sm font-semibold">
                        {executing ? t("executing") : t("execute") || "Execute"}
                    </span>
                </button>

                {/* Logs Button */}
                <button
                    onClick={() => setShowLogs(!showLogs)}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-xl shadow-lg hover:bg-purple-700 transition-all hover:scale-105"
                    title={t("executionLogs") || "Execution Logs"}
                >
                    <History size={18} />
                    <span className="text-sm font-semibold">
                        {t("logs") || "Logs"}
                    </span>
                </button>
            </div>

            {/* Modals */}
            <PipelineManagerModal
                isOpen={showManager}
                onClose={() => setShowManager(false)}
            />
            <ExecutionLogsPanel
                isOpen={showLogs}
                onClose={() => setShowLogs(false)}
            />
        </>
    );
};
