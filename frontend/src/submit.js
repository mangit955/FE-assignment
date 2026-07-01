// submit.js

import { useState } from "react";
import { useStore } from "./store";

const API_URL = process.env.REACT_APP_API_URL ?? "http://localhost:8000";

export const SubmitButton = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);

    const handleSubmit = async () => {
        setIsSubmitting(true);

        try {
            const response = await fetch(`${API_URL}/pipelines/parse`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                const message = await response.text();
                throw new Error(message || "Failed to parse pipeline");
            }

            const result = await response.json();
            alert(
                `Pipeline Summary\n\n` +
                `Nodes: ${result.num_nodes}\n` +
                `Edges: ${result.num_edges}\n` +
                `Valid DAG: ${result.is_dag ? "Yes" : "No"}`
            );
        } catch (error) {
            alert(
                `Could not submit the pipeline.\n\n${error.message}\n\nPlease make sure the backend is running and try again.`
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <button type="button" onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit"}
            </button>
        </div>
    );
}
