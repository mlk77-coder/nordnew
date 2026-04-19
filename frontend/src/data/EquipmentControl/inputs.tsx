import { Input } from "../../types/Sidebar";

export const equipmentControlInputs: Input[] = [
  {
    title: "New equipment",
    inputs: [
      {
        label: "Equipment",
        name: "equipment",
        type: "text",
        size: "full",
      },
      {
        label: "Responsible Person",
        size: "half",
        name: "assign_to",
        type: "user-select",
      },
      {
        label: "Inspection Details",
        name: "Equepment-Inspection Details",
        type: "text",
        size: "half",
      },
      {
        label: "Current Control Date",
        name: "equipment_current_date",
        type: "date",
        size: "half",
      },
      {
        label: "Next Control Date",
        name: "equipment_next_date",
        type: "date",
        size: "half",
      },
      {
        label: "Upload file",
        name: "equipment_Upload file",
        type: "file",
        size: "full",
      },
    ],
  },
];
