/**
 * Triggers a file download from a given URL.
 * Creates a temporary <a> element, clicks it, then removes it.
 *
 * @param {string} fileUrl  - Path to the file (e.g. "/assets/resume.pdf")
 * @param {string} fileName - Name shown in the browser save dialog
 */

export const downloadFile = (fileUrl, fileName) => {
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

/**
 * Downloads Dhanush's resume PDF.
 * Place your actual PDF at: public/assets/DHANUSHMATHAN.pdf
 */

export const downloadResume = () => {
    downloadFile("/assets/DHANUSHMATHAN.pdf", "DHANUSHMATHAN.pdf");
};
