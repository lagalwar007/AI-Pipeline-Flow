// SubmitButton.jsx

import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useSubmitPipeline } from "./hooks/useSubmitPipeline";

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
    setResponse: state.setResponse,
});

export const SubmitButton = () => {
    const { nodes, edges, setResponse } = useStore(selector, shallow);
    const { t } = useTranslation();
    const { submitPipeline, loading } = useSubmitPipeline();

    const handleSubmit = async () => {
        const nodesPayload = nodes.map((node) => ({
            id: node.id,
            type: node.data.nodeType,
        }));
        const edgesPayload = edges.map((edge) => ({
            source: edge.source,
            target: edge.target,
        }));

        if (!nodesPayload.length) {
            toast.error(t("addNodeError"));
            return;
        }

        const result = await submitPipeline({
            nodes: nodesPayload,
            edges: edgesPayload,
        });

        if (!result.success) {
            toast.error(result.error || t("apiError"));
            return;
        }

        setResponse(result.data);

        if (result.data.is_dag) {
            toast.success(t("pipelineValid"), {
                description: t("stats", {
                    nodes: result.data.num_nodes,
                    edges: result.data.num_edges,
                }),
            });
        } else {
            toast.error(t("pipelineInvalid"), {
                description: t("cycleDetected"),
            });
        }
    };

    return (
        <button
            disabled={loading}
            onClick={handleSubmit}
            className={`absolute bottom-6 right-64 px-4 py-2 text-white rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all ${
                loading ? "bg-red-400" : "bg-slate-900"
            }`}
        >
            {loading ? t("processing") : t("submit")}
            {loading && <span className="animate-spin mr-2">⏳</span>}
        </button>
    );
};
