// nodeConfig.js

export const NODE_TYPES = [
    {
        type: "customInput",
        label: "Input",
        textColor: "text-green-400",
        selected:
            "bg-green-100 border-green-600 ring-2 ring-green-400 ring-2 ring-offset-2 shadow-xl scale-[1.02]",
        bgColor: "bg-green-50 border-green-300",
        title: "text-green-700",
        inputBorder: "border-green-400",
    },
    {
        type: "llm",
        label: "LLM",
        textColor: "text-purple-400",
        bgColor: "bg-purple-50 border-purple-300",
        selected:
            "bg-purple-100 border-purple-600 ring-2 ring-purple-400 ring-2 ring-offset-2 shadow-xl scale-[1.02]",
        title: "text-purple-700",
        inputBorder: "border-purple-400",
    },
    {
        type: "customOutput",
        label: "Output",
        textColor: "text-blue-400",
        bgColor: "bg-blue-50 border-blue-300",
        selected:
            "bg-blue-100 border-blue-600 ring-2 ring-blue-400 ring-2 ring-offset-2 shadow-xl scale-[1.02]",
        title: "text-blue-700",
        inputBorder: "border-blue-400",
    },
    {
        type: "text",
        label: "Text",
        textColor: "text-yellow-400",
        bgColor: "bg-yellow-50 border-yellow-300",
        selected:
            "bg-yellow-100 border-yellow-600 ring-2 ring-yellow-400 ring-2 ring-offset-2 shadow-xl scale-[1.02]",
        title: "text-yellow-700",
        inputBorder: "border-yellow-400",
    },
    {
        type: "conditional",
        label: "Conditional",
        textColor: "text-orange-400",
        selected:
            "bg-orange-100 border-orange-600 ring-2 ring-orange-400 ring-2 ring-offset-2 shadow-xl scale-[1.02]",
        bgColor: "bg-orange-50 border-orange-300",
        title: "text-orange-700",
        inputBorder: "border-orange-400",
    },
    {
        type: "loop",
        label: "Loop",
        textColor: "text-red-400",
        selected:
            "bg-red-100 border-red-600 ring-2 ring-red-400 ring-2 ring-offset-2 shadow-xl scale-[1.02]",
        bgColor: "bg-red-50 border-red-300",
        title: "text-red-700",
        inputBorder: "border-red-400",
    },
];

export const handleStyle = {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    border: "2px solid white",
    boxShadow: "0 0 0 1px #7c3aed",
    background: "#7c3aed",
};
