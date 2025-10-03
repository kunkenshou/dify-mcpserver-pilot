import { fileTypeFromBuffer } from "file-type";
import fs from "node:fs";
import path from "node:path";
export const generateFileName = (fileName, ext) => {
    const extWithDot = ext ? `.${ext}` : "";
    return `${replaceSpecialCharacters(fileName)}${extWithDot}`;
};
export const generateFilePath = (downloadDir, filename) => {
    const filePath = path.join(downloadDir, filename);
    return filePath;
};
/**
 * Replace special characters in filename for Windows compatibility
 */
const replaceSpecialCharacters = (filename) => {
    // Windows forbidden characters: < > : " | ? * \ /
    return filename.replace(/[<>:"|?*\\/]/g, "_");
};
/**
 * Ensure directory exists, create if it doesn't
 */
export const ensureDirectoryExists = (dirPath) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
};
export const writeFileSyncWithoutOverwrite = (filePath, arrayBuffer) => {
    const buffer = Buffer.from(arrayBuffer);
    const uniqueFilePath = generateUniqueLocalFilePath(filePath);
    fs.writeFileSync(uniqueFilePath, buffer);
};
export const getFileTypeFromArrayBuffer = async (arrayBuffer) => {
    return fileTypeFromBuffer(arrayBuffer);
};
const generateUniqueLocalFilePath = (filePath) => {
    const internal = (index) => {
        const newFileName = index === 0
            ? path.basename(filePath)
            : `${path.basename(filePath, path.extname(filePath))} (${index})${path.extname(filePath)}`;
        const newFilePath = path.join(path.dirname(filePath), newFileName);
        if (fs.existsSync(newFilePath)) {
            return internal(index + 1);
        }
        return newFilePath;
    };
    return internal(0);
};
