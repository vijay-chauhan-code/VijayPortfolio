import asset from "./resume.generated.json";
export const resume: {
  filename: string;
  file: string | null;
  pages: { src: string; width: number; height: number; paragraphs: string[] }[];
} = asset;
