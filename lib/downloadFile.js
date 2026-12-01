/**
 * Triggers a browser file download for generated text/data content and revokes the object URL afterwards.
 * @param {string} data - File contents.
 * @param {string} fileName - Download file name.
 * @param {string} type - MIME content type.
 * @returns {boolean} True when download was triggered, false if DOM APIs are unavailable.
 */
export function downloadFile(data, fileName, type) {
    if (typeof document === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined") {
        console.error("downloadFile: Browser DOM APIs are unavailable in this environment.");
        return false;
    }

    const blob = new Blob([data ?? ""], { type });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");

    try {
        link.href = objectUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        return true;
    } finally {
        if (link.parentNode) {
            link.parentNode.removeChild(link);
        }
        // Defer revocation so the browser has a tick to start reading the object URL;
        // revoking synchronously right after click() can cancel the download in some browsers.
        const revoke = () => URL.revokeObjectURL(objectUrl);
        if (typeof setTimeout === "function") {
            setTimeout(revoke, 0);
        } else {
            revoke();
        }
    }
}
