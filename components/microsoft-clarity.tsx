"use client";

import { useEffect } from "react";
import Clarity from "@microsoft/clarity";

type MicrosoftClarityProps = {
    layer?: number;
    reason?: string;
};

const MicrosoftClarity = ({ layer, reason }: MicrosoftClarityProps) => {
    useEffect(() => {
        Clarity.init("vfffpnb812");
        if (layer) Clarity.setTag("user_layer", layer.toString());
        if (reason) Clarity.setTag("layer_reason", reason);
    }, [layer, reason]);

    return null;
};

export default MicrosoftClarity;
