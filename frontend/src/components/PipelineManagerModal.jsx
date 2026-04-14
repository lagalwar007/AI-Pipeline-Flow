import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { X, Trash2, Download, Plus } from "lucide-react";
import { useStore } from "../store";
import {
    getAllPipelines,
    deletePipeline,
    savePipeline as savePipelineAPI,
} from "../services/pipelineService";
import { toast } from "sonner";

export const PipelineManagerModal = ({ isOpen, onClose }) => {
    const { t } = useTranslation();
    const [pipelines, setPipelines] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showSaveDialog, setShowSaveDialog] = useState(false);
    const [newPipelineName, setNewPipelineName] = useState("");
    const [newPipelineDesc, setNewPipelineDesc] = useState("");

    const {
        nodes,
        edges,
        setPipelineMetadata,
        loadPipelineIntoCanvas,
        setCurrentPipelineId, // ✅ Added this
    } = useStore((state) => ({
        nodes: state.nodes,
        edges: state.edges,
        setPipelineMetadata: state.setPipelineMetadata,
        loadPipelineIntoCanvas: state.loadPipelineIntoCanvas,
        setCurrentPipelineId: state.setCurrentPipelineId, // ✅ Added this
    }));

    // Fetch pipelines on open
    const fetchPipelines = useCallback(async () => {
        try {
            setLoading(true);
            const data = await getAllPipelines();
            setPipelines(Array.isArray(data) ? data : []);
        } catch (error) {
            toast.error(
                t("failedToLoadPipelines") || "Failed to load pipelines",
            );
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [t]);

    useEffect(() => {
        if (isOpen) {
            fetchPipelines();
        }
    }, [isOpen, fetchPipelines]);

    const handleSavePipeline = async () => {
        if (!newPipelineName.trim()) {
            toast.error(
                t("pipelineNameRequired") || "Pipeline name is required",
            );
            return;
        }

        try {
            setLoading(true);
            const savedPipeline = await savePipelineAPI(
                newPipelineName,
                newPipelineDesc,
                nodes,
                edges,
            );
            // ✅ CRITICAL: Set the pipeline ID in store after saving
            setCurrentPipelineId(savedPipeline.id);
            setPipelineMetadata(newPipelineName, newPipelineDesc);
            toast.success(t("pipelineSaved") || "Pipeline saved successfully");
            setShowSaveDialog(false);
            setNewPipelineName("");
            setNewPipelineDesc("");
            await fetchPipelines();
        } catch (error) {
            toast.error(t("failedToSavePipeline") || "Failed to save pipeline");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleLoadPipeline = (pipeline) => {
        loadPipelineIntoCanvas(pipeline);
        // ✅ Also set current pipeline ID when loading
        setCurrentPipelineId(pipeline.id);
        toast.success(t("pipelineLoaded") || "Pipeline loaded");
        onClose();
    };

    const handleDeletePipeline = async (pipelineId) => {
        if (window.confirm(t("confirmDelete") || "Are you sure?")) {
            try {
                await deletePipeline(pipelineId);
                toast.success(t("pipelineDeleted") || "Pipeline deleted");
                await fetchPipelines();
                // ✅ Clear current pipeline ID if deleted pipeline was current
                if (pipelineId === useStore.getState().currentPipelineId) {
                    setCurrentPipelineId(null);
                }
            } catch (error) {
                toast.error(
                    t("failedToDeletePipeline") || "Failed to delete pipeline",
                );
                console.error(error);
            }
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-96 max-h-96 flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">
                        {t("managePipelines") || "Manage Pipelines"}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-gray-200 rounded transition"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {loading && !showSaveDialog ? (
                        <div className="text-center text-gray-500 py-8">
                            {t("loading") || "Loading..."}
                        </div>
                    ) : showSaveDialog ? (
                        <div className="space-y-3">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">
                                    {t("pipelineName") || "Pipeline Name"}
                                </label>
                                <input
                                    type="text"
                                    value={newPipelineName}
                                    onChange={(e) =>
                                        setNewPipelineName(e.target.value)
                                    }
                                    placeholder="Enter pipeline name"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                    autoFocus
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">
                                    {t("description") || "Description"}
                                </label>
                                <textarea
                                    value={newPipelineDesc}
                                    onChange={(e) =>
                                        setNewPipelineDesc(e.target.value)
                                    }
                                    placeholder="Enter description (optional)"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                    rows="3"
                                />
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleSavePipeline}
                                    disabled={loading}
                                    className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50"
                                >
                                    {t("save") || "Save"}
                                </button>
                                <button
                                    onClick={() => setShowSaveDialog(false)}
                                    className="flex-1 bg-gray-300 text-gray-900 px-3 py-2 rounded-lg font-semibold hover:bg-gray-400"
                                >
                                    {t("cancel") || "Cancel"}
                                </button>
                            </div>
                        </div>
                    ) : pipelines.length === 0 ? (
                        <div className="text-center text-gray-500 py-8">
                            {t("noPipelinesYet") || "No pipelines yet"}
                        </div>
                    ) : (
                        pipelines.map((pipeline) => (
                            <div
                                key={pipeline.id}
                                className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                            >
                                <div className="flex items-start justify-between mb-1">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 text-sm">
                                            {pipeline.name}
                                        </h3>
                                        <p className="text-xs text-gray-600">
                                            {pipeline.description}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() =>
                                                handleLoadPipeline(pipeline)
                                            }
                                            className="p-1 text-blue-600 hover:bg-blue-100 rounded transition"
                                            title="Load"
                                        >
                                            <Download size={16} />
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleDeletePipeline(
                                                    pipeline.id,
                                                )
                                            }
                                            className="p-1 text-red-600 hover:bg-red-100 rounded transition"
                                            title="Delete"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <div className="text-xs text-gray-500">
                                    {pipeline.nodes?.length || 0} nodes,{" "}
                                    {pipeline.edges?.length || 0} edges
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-200 bg-gray-50">
                    <button
                        onClick={() => setShowSaveDialog(true)}
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
                    >
                        <Plus size={18} />
                        {t("savePipeline") || "Save Current Pipeline"}
                    </button>
                </div>
            </div>
        </div>
    );
};
