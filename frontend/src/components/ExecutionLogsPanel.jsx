import { useTranslation } from "react-i18next";
import { X, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { useStore } from "../store";

export const ExecutionLogsPanel = ({ isOpen, onClose }) => {
    const { t } = useTranslation();
    const { executionLogs, isExecuting } = useStore((state) => ({
        executionLogs: state.executionLogs,
        isExecuting: state.isExecuting,
    }));

    if (!isOpen) return null;

    const getStatusIcon = (status) => {
        switch (status) {
            case "success":
                return <CheckCircle size={16} className="text-green-600" />;
            case "error":
                return <AlertCircle size={16} className="text-red-600" />;
            default:
                return <Clock size={16} className="text-gray-600" />;
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "success":
                return "bg-green-100 text-green-800";
            case "error":
                return "bg-red-100 text-red-800";
            case "pending":
                return "bg-yellow-100 text-yellow-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <div className="fixed bottom-0 right-0 w-96 h-96 bg-white border-l border-t border-gray-300 shadow-lg rounded-tl-lg flex flex-col z-50">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-slate-50">
                <h3 className="font-semibold text-gray-900">
                    {t("executionLogs") || "Execution Logs"}
                </h3>
                <button
                    onClick={onClose}
                    className="p-1 hover:bg-gray-200 rounded transition"
                >
                    <X size={18} className="text-gray-600" />
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {isExecuting && (
                    <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded text-sm">
                        <div className="animate-spin">
                            <Clock size={16} className="text-blue-600" />
                        </div>
                        <span className="text-blue-900">
                            {t("executingPipeline") || "Executing pipeline..."}
                        </span>
                    </div>
                )}

                {executionLogs ? (
                    <div className="space-y-4">
                        {/* Pipeline Status */}
                        <div className="pb-3 border-b border-gray-200">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-semibold text-gray-900">
                                    {t("status") || "Status"}
                                </span>
                                <span
                                    className={`px-2 py-1 text-xs font-semibold rounded ${getStatusBadge(
                                        executionLogs.status,
                                    )}`}
                                >
                                    {executionLogs.status?.toUpperCase()}
                                </span>
                            </div>
                            <div className="text-xs text-gray-600">
                                {t("executedAt") || "Executed at"}:{" "}
                                {new Date(
                                    executionLogs.created_at,
                                ).toLocaleString()}
                            </div>
                        </div>

                        {/* Node Logs */}
                        <div>
                            <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                                {t("nodeLogs") || "Node Logs"}
                            </h4>
                            <div className="space-y-2">
                                {executionLogs.logs?.map((log, index) => (
                                    <div
                                        key={index}
                                        className="p-2 bg-gray-50 border border-gray-200 rounded text-xs space-y-1"
                                    >
                                        <div className="flex items-center gap-2">
                                            {getStatusIcon(log.status)}
                                            <span className="font-semibold text-gray-900">
                                                {log.node_id}
                                            </span>
                                            <span className="text-gray-600">
                                                ({log.node_type})
                                            </span>
                                        </div>
                                        {log.output && (
                                            <div className="text-gray-700 ml-6 bg-white p-1 rounded border border-gray-200 font-mono">
                                                {log.output}
                                            </div>
                                        )}
                                        <div className="text-gray-500 ml-6 text-xs">
                                            {new Date(
                                                log.timestamp,
                                            ).toLocaleTimeString()}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                        {t("noExecutionLogs") || "No execution logs yet"}
                    </div>
                )}
            </div>
        </div>
    );
};
