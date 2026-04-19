export interface SheetData {
  id: number;
  rows: Array<{ [key: string]: number | string }>;
  nextRowId: number;
}

export interface FormType {
  [key: string]:
    | null
    | string
    | FileList
    | boolean
    | number
    | string[]
    | { value: string; id: string }
    | FormType[]
    | SheetData[]
    | Array<{ [key: string]: number | string }>;
}
