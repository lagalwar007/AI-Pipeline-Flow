import { useState } from "react";
import { parsePipeline } from "../services/pipelineService";

export const useSubmitPipeline = () => {
    const [loading, setLoading] = useState(false);

    const submitPipeline = async ({ nodes, edges }) => {
        setLoading(true);
        try {
            return await parsePipeline({ nodes, edges });
        } finally {
            setLoading(false);
        }
    };

    return { submitPipeline, loading };
};
