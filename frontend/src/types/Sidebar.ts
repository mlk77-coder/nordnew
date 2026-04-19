import { GridColDef, GridRowId } from "@mui/x-data-grid";
import { Dispatch, JSX, MouseEvent, ReactNode, SetStateAction } from "react";
import { FormType } from "./Form";

export type Permission = "super-admin" | "admin" | "user" | "visitor" | "hr";

export interface Option {
  value?: string;
  label: string;
}
export interface FetchedOption {
  endpoint: string;
  name: string;
}
export interface Input {
  label?: string | ReactNode;
  size?: "half" | "full";
  name?: string;
  optional?: boolean;
  type?:
    | "multi-select"
    | "text"
    | "select"
    | "textarea"
    | "file"
    | "radio"
    | "date"
    | "time"
    | "password"
    | "number"
    | "location"
    | "assign"
    | "hidden"
    | "sign"
    | "select-search"
    | "user-select"
    | "checkbox";
  options?: Option[] | FetchedOption;
  onValue?: {
    [key: string]: Input[];
  };
  subTitle?: string;
  inputs?: Input[];
  title?: string;
  multiple?: boolean;
  info?: ReactNode;
  infoType?: "text" | "component";
  showInfoOnView?: true;
  hideColumn?: boolean;
  assignRepetitive?: boolean;
  deletable?: boolean;
  repeatNumber?: number;
  parent?: Input;
  height?: "small" | "medium";
  readonly?: boolean;
  /** When set, shows AI suggestions for this text/textarea field */
  aiAssistant?: { moduleType: string };
  steps?: {
    customAddElement?: ({
      form,
      setForm,
      editForm,
    }: {
      form: FormType;
      setForm: Dispatch<SetStateAction<FormType>>;
      editForm?: FormType;
    }) => ReactNode;
    customViewElement?: ({ form }: { form: FormType }) => ReactNode;
    inputs?: Input[];
    title: string;
    icon?: ReactNode;
    customRequiredFunction?: (form: FormType) => string;
    getTableDataForExport?: (
      viewForm: FormType,
      users: Option[],
    ) => {
      title: string;
      headers: string[];
      rows: string[][];
    }[];
  }[];
}
export interface Form {
  inputs: Input[];
}
export interface Row {
  id: string | number;
  [key: string]: string | number;
}
type AlertType = "success" | "error";
export interface Action {
  permissions?: Permission[];
  icon: ReactNode;
  onClick: ({
    row,
    token,
    reloadData,
    showAlert,
    closeAlert,
    activeProject,
    event,
  }: {
    row: Row;
    token: string | null;
    reloadData: () => void;
    showAlert: (message: string, severity?: AlertType) => void;
    closeAlert: () => void;
    activeProject: ActiveProject | null;
    event: MouseEvent;
  }) => void;
  color?: string;
}
export interface LinkType {
  text?: string | ((text: string) => string);
  href?: string;
  links?: LinkType[];
  desc?: string;
  features?: string[];
  onClick?: () => void;
  inputs?: Input[] | Input[][];
  type?: "home" | "form" | "list" | "custom" | "view" | "edit" | "links";
  columns?: GridColDef[];
  component?: ReactNode;
  endpoint?:
    | "users"
    | "projects"
    | "sds"
    | "safety-tools?toolType=pre-task-checklist"
    | "entrance-log"
    | "safety-tools?toolType=toolbox-talk"
    | "risk-assessment"
    | "job-safety-analysis"
    | "safety-tools"
    | "minutes-of-meeting"
    | "safety-tools?toolType=equipment-control"
    | "permit-to-work"
    | "hazop/studies";
  actions?: Action[];
  permissions?: Permission[];
  hideOnSidebar?: boolean;
  addHref?: string;
  listHref?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dataGridCustomProps?: any;
  layout?: ({ children }: { children: ReactNode }) => JSX.Element;
  icon?: ReactNode;
  viewLink?: (id: GridRowId) => string;
  editLink?: (id: GridRowId) => string;
  customButton?: {
    text: string;
    href: string;
    icon: ReactNode;
  };
  customTitleButton?: {
    text: string;
    onClick: (activeProjectId: string) => void;
    icon: ReactNode;
  };
  showOnBottomList?: boolean;
  hasNoLayout?: boolean;
  to?: string;
  showLinksFromRoute?: string;
  parent?: LinkType;
}

export interface ActiveProject {
  name: string;
  id: string;
}
