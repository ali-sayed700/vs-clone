import type { Ifile } from "../interface";


export const FileExists = (arr: Ifile[] , id:string) => {
  return arr.some(obj => obj.id === id);
};