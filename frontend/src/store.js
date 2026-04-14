// store.js

import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
} from "reactflow";

export const useStore = create(
    devtools((set, get) => ({
        // Existing state
        nodes: [],
        edges: [],
        response: {},
        nodeIDs: {},

        // Phase 1: Undo/Redo History
        history: [],
        historyIndex: -1,

        // Phase 1: Pipeline Management
        currentPipelineId: null,
        pipelineName: "",
        pipelineDescription: "",

        // Phase 1: Execution
        executionLogs: null,
        isExecuting: false,

        // === EXISTING ACTIONS (PRESERVED) ===
        setResponse: (result) => {
            set({ response: result });
        },
        getResponse: () => {
            return { ...get().response };
        },
        getNodeID: (type) => {
            const newIDs = { ...get().nodeIDs };
            if (newIDs[type] === undefined) {
                newIDs[type] = 0;
            }
            newIDs[type] += 1;
            set({ nodeIDs: newIDs });
            return `${type}-${newIDs[type]}`;
        },
        addNode: (node) => {
            const state = get();
            const newNodes = [...state.nodes, node];
            const newHistory = [
                ...state.history.slice(0, state.historyIndex + 1),
                { nodes: newNodes, edges: state.edges },
            ];
            set({
                nodes: newNodes,
                history: newHistory,
                historyIndex: newHistory.length - 1,
            });
        },
        onNodesChange: (changes) => {
            const state = get();
            const newNodes = applyNodeChanges(changes, state.nodes);
            const newHistory = [
                ...state.history.slice(0, state.historyIndex + 1),
                { nodes: newNodes, edges: state.edges },
            ];
            set({
                nodes: newNodes,
                history: newHistory,
                historyIndex: newHistory.length - 1,
            });
        },
        onEdgesChange: (changes) => {
            const state = get();
            const newEdges = applyEdgeChanges(changes, state.edges);
            const newHistory = [
                ...state.history.slice(0, state.historyIndex + 1),
                { nodes: state.nodes, edges: newEdges },
            ];
            set({
                edges: newEdges,
                history: newHistory,
                historyIndex: newHistory.length - 1,
            });
        },
        onConnect: (connection) => {
            const state = get();
            const newEdges = addEdge(
                {
                    ...connection,
                    type: "smoothstep",
                    animated: true,
                    markerEnd: {
                        type: MarkerType.Arrow,
                        height: "20px",
                        width: "20px",
                    },
                },
                state.edges,
            );
            const newHistory = [
                ...state.history.slice(0, state.historyIndex + 1),
                { nodes: state.nodes, edges: newEdges },
            ];
            set({
                edges: newEdges,
                history: newHistory,
                historyIndex: newHistory.length - 1,
            });
        },
        updateNodeField: (nodeId, fieldName, fieldValue) => {
            const state = get();
            const newNodes = state.nodes.map((node) => {
                if (node.id === nodeId) {
                    return {
                        ...node,
                        data: { ...node.data, [fieldName]: fieldValue },
                    };
                }
                return node;
            });
            const newHistory = [
                ...state.history.slice(0, state.historyIndex + 1),
                { nodes: newNodes, edges: state.edges },
            ];
            set({
                nodes: newNodes,
                history: newHistory,
                historyIndex: newHistory.length - 1,
            });
        },

        // === NEW PHASE 1 ACTIONS ===

        // Undo/Redo
        undo: () => {
            const state = get();
            if (state.historyIndex > 0) {
                const newIndex = state.historyIndex - 1;
                const { nodes, edges } = state.history[newIndex];
                set({
                    nodes,
                    edges,
                    historyIndex: newIndex,
                });
            }
        },
        redo: () => {
            const state = get();
            if (state.historyIndex < state.history.length - 1) {
                const newIndex = state.historyIndex + 1;
                const { nodes, edges } = state.history[newIndex];
                set({
                    nodes,
                    edges,
                    historyIndex: newIndex,
                });
            }
        },

        // Pipeline Management
        setPipelineMetadata: (name, description) => {
            set({ pipelineName: name, pipelineDescription: description });
        },
        setCurrentPipelineId: (id) => {
            set({ currentPipelineId: id });
        },
        loadPipelineIntoCanvas: (pipelineData) => {
            set({
                nodes: pipelineData.nodes || [],
                edges: pipelineData.edges || [],
                currentPipelineId: pipelineData.id,
                pipelineName: pipelineData.name,
                pipelineDescription: pipelineData.description,
                history: [
                    {
                        nodes: pipelineData.nodes || [],
                        edges: pipelineData.edges || [],
                    },
                ],
                historyIndex: 0,
            });
        },
        clearPipeline: () => {
            set({
                nodes: [],
                edges: [],
                currentPipelineId: null,
                pipelineName: "",
                pipelineDescription: "",
                history: [],
                historyIndex: -1,
            });
        },

        // Execution
        setExecutionLogs: (logs) => {
            set({ executionLogs: logs });
        },
        setIsExecuting: (isExecuting) => {
            set({ isExecuting });
        },

        // Get current pipeline data
        getPipelineData: () => {
            const state = get();
            return {
                name: state.pipelineName,
                description: state.pipelineDescription,
                nodes: state.nodes,
                edges: state.edges,
            };
        },
    })),
);
