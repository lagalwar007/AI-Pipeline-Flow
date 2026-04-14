// nodeIcons.js

import {
    Database,
    Brain,
    ArrowRightCircle,
    FileText,
    Filter,
    Timer,
    GitBranch,
} from "lucide-react";

export const NODE_ICONS = {
    customInput: Database,
    llm: Brain,
    customOutput: ArrowRightCircle,
    text: FileText,

    // Your custom nodes (Part 1 requirement)
    loop: Filter,
    // delay: Timer,
    conditional: GitBranch,
};
