import { API_PARAMS, API_ENDPOINT } from "../config/apiConfig";

const API_URL = `${API_PARAMS.url}:${API_PARAMS.port}`;

// Legacy endpoint for validation
export const parsePipeline = async ({ nodes, edges }) => {
    try {
        const response = await fetch(
            `${API_URL}/${API_ENDPOINT.pipeLineSubmit}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ nodes, edges }),
            },
        );

        if (!response.ok) {
            throw new Error("Failed to parse pipeline");
        }

        const data = await response.json();

        return {
            success: true,
            data,
        };
    } catch (error) {
        return {
            success: false,
            error: error.message || "Something went wrong",
        };
    }
};

// ===== PHASE 1: NEW CRUD ENDPOINTS =====

// Create new pipeline
export const savePipeline = async (name, description, nodes, edges) => {
    try {
        const response = await fetch(`${API_URL}/pipelines`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, description, nodes, edges }),
        });

        if (!response.ok) {
            throw new Error("Failed to save pipeline");
        }

        return await response.json();
    } catch (error) {
        console.error("Save pipeline error:", error);
        throw error;
    }
};

// Get all pipelines
export const getAllPipelines = async () => {
    try {
        const response = await fetch(`${API_URL}/pipelines`);

        if (!response.ok) {
            throw new Error("Failed to fetch pipelines");
        }

        return await response.json();
    } catch (error) {
        console.error("Get all pipelines error:", error);
        throw error;
    }
};

// Get single pipeline
export const getPipeline = async (pipelineId) => {
    try {
        const response = await fetch(`${API_URL}/pipelines/${pipelineId}`);

        if (!response.ok) {
            throw new Error("Pipeline not found");
        }

        return await response.json();
    } catch (error) {
        console.error("Get pipeline error:", error);
        throw error;
    }
};

// Update pipeline
export const updatePipeline = async (
    pipelineId,
    name,
    description,
    nodes,
    edges,
) => {
    try {
        const response = await fetch(`${API_URL}/pipelines/${pipelineId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, description, nodes, edges }),
        });

        if (!response.ok) {
            throw new Error("Failed to update pipeline");
        }

        return await response.json();
    } catch (error) {
        console.error("Update pipeline error:", error);
        throw error;
    }
};

// Delete pipeline
export const deletePipeline = async (pipelineId) => {
    try {
        const response = await fetch(`${API_URL}/pipelines/${pipelineId}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            throw new Error("Failed to delete pipeline");
        }

        return await response.json();
    } catch (error) {
        console.error("Delete pipeline error:", error);
        throw error;
    }
};

// Execute pipeline
export const executePipeline = async (pipelineId) => {
    try {
        const response = await fetch(
            `${API_URL}/pipelines/${pipelineId}/execute`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
            },
        );

        if (!response.ok) {
            throw new Error("Failed to execute pipeline");
        }

        return await response.json();
    } catch (error) {
        console.error("Execute pipeline error:", error);
        throw error;
    }
};

// Get execution logs
export const getExecutionLogs = async (executionId) => {
    try {
        const response = await fetch(`${API_URL}/executions/${executionId}`);

        if (!response.ok) {
            throw new Error("Execution not found");
        }

        return await response.json();
    } catch (error) {
        console.error("Get execution logs error:", error);
        throw error;
    }
};

// Get all executions for a pipeline
export const getPipelineExecutions = async (pipelineId) => {
    try {
        const response = await fetch(
            `${API_URL}/pipelines/${pipelineId}/executions`,
        );

        if (!response.ok) {
            throw new Error("Failed to fetch executions");
        }

        return await response.json();
    } catch (error) {
        console.error("Get pipeline executions error:", error);
        throw error;
    }
};
