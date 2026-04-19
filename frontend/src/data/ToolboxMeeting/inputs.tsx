import { Input } from "../../types/Sidebar";
import {
  createRiskLevelInput,
  createYesNoNaInput,
} from "../../utils/functions";

export const toolboxMeetingInputs: Input[] = [
  {
    title: "About the talk",
    inputs: [
      {
        label: "talk Number",
        name: "meeting_number",
        type: "text",
        size: "full",
      },
      {
        label: "Key Discussion Points",
        name: "discussion_points",
        type: "textarea",
        size: "full",
      },
      {
        label: "Attenders",
        size: "half",
        name: "assign_to",
        type: "user-select",
        multiple: true,
      },
      {
        label: "Date",
        name: "meeting_date",
        type: "date",
        size: "half",
      },
    ],
  },

  {
    title: "Follow-up and Action Taken",
    assignRepetitive: true,
    name: "follow_up_tasks",
    inputs: [
      {
        label: "Action Taken",
        name: "action_taken",
        type: "textarea",
        size: "full",
      },
    ],
  },
  createRiskLevelInput("What is the current risk level?"),

  {
    title: "Additional Safety Tools",
    inputs: [
      {
        label: "Additional Safety Tools",
        size: "full",
        name: "Additional",
        type: "radio",
        options: [
          {
            value: "jsa",
            label: "JSA",
          },

          {
            value: "Special Risk Assessments",
            label: "Special Risk Assessments",
          },
          {
            value: "Safety Checklistsair",
            label: "Safety Checklists",
          },
          {
            value: "PPE and Spescial Safety Equipment",
            label: "PPE and Spescial Safety Equipment ",
          },
        ],
      },
    ],
  },
  {
    title: "Pre-Work Checklist",
    inputs: [
      ...createYesNoNaInput("Are all workers wearing proper PPE?"),
      ...createYesNoNaInput("Is the workplace prepared and safe for work?"),
      ...createYesNoNaInput(
        "Have potenstial hazards been identified and addressed?",
      ),
      ...createYesNoNaInput(
        "Is the team aware of today’s tasks and safety protocol’s?",
      ),
    ],
  },
  {
    // title: "Signatures",
    // inputs: [
    //   {
    //     //title: "Attenders",
    //     label: "Attenders",
    //     name: "Success Sign",
    //     type: "signature",
    //     size: "half",
    //   },
    // {
    //   title: "Site Manager",
    //   label: "Site Manager",
    //   name: "site_manager",
    //   type: "signature",
    //   size: "half",
    // },
    // {
    //   title: "Site Manager's Signature",
    //   label: "Site Manager's Signature",
    //   name: "site_manager_signature",
    //   type: "signature",
    //   size: "half",
    // },
    // {
    //   title: "Attendee Signatures",
    //   label: "Attendee Signatures",
    //   name: "attendee_signatures",
    //   type: "signature",
    //   size: "half",
    // },
    //   ],
  },
];
