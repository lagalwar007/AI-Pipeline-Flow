// SubmitButton.jsx

import { useStore } from "./store";
import { shallow } from "zustand/shallow";

import { useTranslation } from "react-i18next";
import { useSubmitPipeline } from "./hooks/useSubmitPipeline";

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
    setResponse: state.setResponse,
});

export const SubmitButton = () => {
    const { nodes, edges, setResponse } = useStore(selector, shallow);
    const { t } = useTranslation();

    const nodesPayload = nodes.map((node) => ({
        id: node.id,
        type: node.data.nodeType,
    }));
    const edgesPayload = edges.map((data) => ({
        source: data.source,
        target: data.target,
    }));

    const { submit, loading, data } = useSubmitPipeline(
        { nodes: nodesPayload },
        { edges: edgesPayload },
        t,
    );
    setResponse(data);

    return (
        <button
            disabled={loading}
            onClick={submit}
            className={`absolute bottom-6 right-64 
  px-4 py-2 
 text-white 
  rounded-xl
  shadow-lg 
  hover:shadow-2xl 
  hover:scale-105 
  transition-all ${loading ? "bg-red-400" : "bg-slate-900"}`}
        >
            {loading ? t("processing") : t("submit")}
            {loading && <span className="animate-spin mr-2">⏳</span>}
        </button>
    );
};
