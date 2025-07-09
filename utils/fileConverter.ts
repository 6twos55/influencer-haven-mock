/**
 * Converts a Blob object (which includes File objects) into a Data URI string.
 * @param blob The Blob or File to convert.
 * @returns A Promise that resolves with the Data URI string.
 */
export const convertBlobToDataURI = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to read blob as Data URI."));
      }
    };
    reader.onerror = (error) => {
      reject(error);
    };
    reader.readAsDataURL(blob);
  });
};
