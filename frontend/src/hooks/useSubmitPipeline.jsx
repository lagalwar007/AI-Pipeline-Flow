import { useState } from "react";
import { toast } from "sonner";
import { parsePipeline } from "../services/pipelineService";

export const useSubmitPipeline = ({ nodes }, { edges }, t) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(false);

    const submit = async () => {
        if (!nodes.length) {
            toast.error(t("addNodeError"));
            return;
        }

        setLoading(true);

        try {
            const result = await parsePipeline({
                nodes,
                edges,
            });

            if (result.success) {
                const data = result.data;
                if (data.is_dag) {
                    toast.success(t("pipelineValid"), {
                        description: t("stats", {
                            nodes: data.num_nodes,
                            edges: data.num_edges,
                        }),
                    });
                } else {
                    toast.error(t("pipelineInvalid"), {
                        description: t("cycleDetected"),
                    });
                }
                setData(data);
            } else {
                toast.error(result.error);
                setLoading(false);
            }
        } catch (err) {
            console.log(err);
            toast.error(t("apiError"));
        } finally {
            setLoading(false);
        }
    };

    return { submit, loading, data };
};
