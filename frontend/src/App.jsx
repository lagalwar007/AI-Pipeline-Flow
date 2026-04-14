// import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./PipelineUI";
import { SubmitButton } from "./submit";
import { PipelineToolbar } from "./components/PipelineToolbar";
import { PipelineSidebar } from "./layout/PipelineSidebar";
import { PipelineCanvas } from "./layout/PipelineCanvas";
import { Toaster } from "sonner";
import "./i18n/i18n";

function App() {
    return (
        <div className="flex h-screen">
            <Toaster position="top-center" richColors />
            {/* <PipelineToolbar /> */}
            <PipelineSidebar />
            <PipelineCanvas>
                <PipelineUI />
                <SubmitButton />
                <PipelineToolbar />
            </PipelineCanvas>
        </div>
    );
}

export default App;
