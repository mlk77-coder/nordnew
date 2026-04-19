import { Input } from "../../../types/Sidebar";
import { environmentalInputs } from "./environmental";
import { occupationalInputs } from "./occupational";
import { safetyInputs } from "./safty";
import { securityInputs } from "./security";

export const incidentsInputs: Input[] = [
  {
    title: "caseInvestigations.date_of_report",
    inputs: [
      {
        label: "caseInvestigations.date_of_report_label",
        size: "half",
        name: "date",
        type: "date",
      },
      {
        label: "caseInvestigations.time_of_report",
        size: "half",
        name: "time",
        type: "time",
      },
    ],
  },
  {
    label: "caseInvestigations.report_type",
    name: "type",
    size: "full",
    type: "select",
    options: [
      {
        label: "caseInvestigations.safety_investigation",
        value: "safety",
      },
      {
        label: "caseInvestigations.security_investigation",
        value: "security",
      },
      {
        label: "caseInvestigations.environmental_investigation",
        value: "environmental",
      },
      {
        label: "caseInvestigations.occupational_health_investigation",
        value: "occupational",
      },
    ],
    onValue: {
      safety: safetyInputs,
      security: securityInputs,
      environmental: environmentalInputs,
      occupational: occupationalInputs,
    },
  },
  {
    title: "form.follow_up_case_closure",
    assignRepetitive: true,
    inputs: [
      {
        label: "form.assigned_to",
        size: "half",
        name: "assign_to",
        type: "user-select",
      },
      {
        label: "form.deadline",
        size: "half",
        name: "date_completed",
        type: "date",
      },
      {
        label: "form.action_taken",
        size: "full",
        name: "action_taken",
        type: "textarea",
      },
    ],
  },
];
