import { useState, useRef } from "react";
import { useProfiles } from "@eldritchtools/shared-components";

function MigrationTab() {
    const { currentProfile, exportProfile } = useProfiles();
    const [dataString, setDataString] = useState("");
    const textAreaRef = useRef(null);
    const [copySuccess, setCopySuccess] = useState('');

    exportProfile(currentProfile).then(data => setDataString(data));

    const handleCopy = async () => {
        if (textAreaRef.current) {
            try {
                await navigator.clipboard.writeText(textAreaRef.current.value);
                setCopySuccess('Copied!');
                setTimeout(() => setCopySuccess(''), 2000);
            } catch (err) {
                setCopySuccess('Failed to copy!');
                console.error('Failed to copy text: ', err);
            }
        }
    };

    return <div style={{ height: "95%", width: "80%", display: "flex", flexDirection: "column", gap: "1rem", overflowY: "auto" }}>
        <span>
            This tab exists to let users export their data to the <a href="https://limbus-md.eldritchtools.com">newer version of the site</a>.
            <br /> <br />
            To export the data, copy the text below and paste it in the corresponding tab in the new site.
            <br /> <br />
            <textarea style={{ height: "5rem", width: "90%" }} ref={textAreaRef} readOnly={true} value={dataString} onClick={handleCopy} />
            <div>{copySuccess ?? null}</div>
        </span>
    </div>;
}

export default MigrationTab;
