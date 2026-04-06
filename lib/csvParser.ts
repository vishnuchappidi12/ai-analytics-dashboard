import Papa, { ParseResult } from "papaparse";

export const parseCSV = (
  file: File
): Promise<Record<string, any>[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, any>>(file, {
      header: true,
      skipEmptyLines: true,

      complete: (
        results: ParseResult<Record<string, any>>
      ) => {
        resolve(results.data);
      },

      // ✅ FIXED TYPE HERE
      error: (error: Error) => {
        reject(error);
      },
    });
  });
};