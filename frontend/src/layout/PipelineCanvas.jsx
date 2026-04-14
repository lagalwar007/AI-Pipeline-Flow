export const PipelineCanvas = ({ children }) => {
    return (
        <div className="flex-1 relative bg-gray-100 overflow-hidden">
            {/* Grid Background */}
            <div
                className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] 
                    [bg-size:20px_20px]
                    opacity-70"
            />
            {/* Actual Flow Content */}
            <div className="relative w-full h-full z-10">{children}</div>
        </div>
    );
};
