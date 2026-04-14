// store.js

import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
} from "reactflow";

const createSnapshot = (nodes, edges) => ({
    nodes: [...nodes],
    edges: [...edges],
});

export const useStore = create(
    devtools((set, get) => ({
        nodes: [],
        edges: [],
        response: {},
        nodeIDs: {},
        history: [],
        historyIndex: -1,
        currentPipelineId: null,
        pipelineName: "",
        pipelineDescription: "",
        executionLogs: null,
        isExecuting: false,

        setResponse: (result) => set({ response: result }),
        getResponse: () => ({ ...get().response }),

        getNodeID: (type) => {
            const nodeIDs = { ...get().nodeIDs };
            nodeIDs[type] = (nodeIDs[type] || 0) + 1;
            set({ nodeIDs });
            return `${type}-${nodeIDs[type]}`;
        },

        addNode: (node) => {
            const state = get();
            const nodes = [...state.nodes, node];
            const history = [
                ...state.history.slice(0, state.historyIndex + 1),
                createSnapshot(nodes, state.edges),
            ];

            set({
                nodes,
                history,
                historyIndex: history.length - 1,
            });
        },

        onNodesChange: (changes) => {
            const state = get();
            const nodes = applyNodeChanges(changes, state.nodes);
            const history = [
                ...state.history.slice(0, state.historyIndex + 1),
                createSnapshot(nodes, state.edges),
            ];

            set({
                nodes,
                history,
                historyIndex: history.length - 1,
            });
        },

        onEdgesChange: (changes) => {
            const state = get();
            const edges = applyEdgeChanges(changes, state.edges);
            const history = [
                ...state.history.slice(0, state.historyIndex + 1),
                createSnapshot(state.nodes, edges),
            ];

            set({
                edges,
                history,
                historyIndex: history.length - 1,
            });
        },

        onConnect: (connection) => {
            const state = get();
            const edges = addEdge(
                {
                    ...connection,
                    type: "smoothstep",
                    animated: true,
                    markerEnd: {
                        type: MarkerType.Arrow,
                        height: 20,
                        width: 20,
                    },
                },
                state.edges,
            );
            const history = [
                ...state.history.slice(0, state.historyIndex + 1),
                createSnapshot(state.nodes, edges),
            ];

            set({
                edges,
                history,
                historyIndex: history.length - 1,
            });
        },

        updateNodeField: (nodeId, fieldName, fieldValue) => {
            const state = get();
            const nodes = state.nodes.map((node) =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, [fieldName]: fieldValue } }
                    : node,
            );
            const history = [
                ...state.history.slice(0, state.historyIndex + 1),
                createSnapshot(nodes, state.edges),
            ];

            set({
                nodes,
                history,
                historyIndex: history.length - 1,
            });
        },

        undo: () => {
            const state = get();
            if (state.historyIndex <= 0) return;
            const newIndex = state.historyIndex - 1;
            const snapshot = state.history[newIndex];

            set({
                nodes: snapshot.nodes,
                edges: snapshot.edges,
                historyIndex: newIndex,
            });
        },

        redo: () => {
            const state = get();
            if (state.historyIndex >= state.history.length - 1) return;
            const newIndex = state.historyIndex + 1;
            const snapshot = state.history[newIndex];

            set({
                nodes: snapshot.nodes,
                edges: snapshot.edges,
                historyIndex: newIndex,
            });
        },

        setPipelineMetadata: (name, description) =>
            set({ pipelineName: name, pipelineDescription: description }),
        setCurrentPipelineId: (id) => set({ currentPipelineId: id }),

        loadPipelineIntoCanvas: (pipelineData) => {
            const nodes = pipelineData.nodes || [];
            const edges = pipelineData.edges || [];

            set({
                nodes,
                edges,
                currentPipelineId: pipelineData.id ?? null,
                pipelineName: pipelineData.name ?? "",
                pipelineDescription: pipelineData.description ?? "",
                history: [createSnapshot(nodes, edges)],
                historyIndex: 0,
            });
        },

        clearPipeline: () =>
            set({
                nodes: [],
                edges: [],
                currentPipelineId: null,
                pipelineName: "",
                pipelineDescription: "",
                history: [],
                historyIndex: -1,
            }),

        setExecutionLogs: (logs) => set({ executionLogs: logs }),
        setIsExecuting: (isExecuting) => set({ isExecuting }),

        getPipelineData: () => {
            const state = get();
            return {
                id: state.currentPipelineId,
                name: state.pipelineName,
                description: state.pipelineDescription,
                nodes: state.nodes,
                edges: state.edges,
            };
        },
    }))
);
