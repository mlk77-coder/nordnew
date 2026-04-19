import { Input } from "../../types/Sidebar";
import ParticipantsWithPresent from "../../components/RiskAssessment/ParticipantsWithPresent";
import ViewParticipantsWithPreset from "../../components/RiskAssessment/ViewParticipantsWithPreset";
import ActionLogs from "../../components/RiskAssessment/ActionLogs";
import ViewActionLogs from "../../components/RiskAssessment/ViewActionLogs";
import Attachments from "../../components/RiskAssessment/Attachments";
import DiscussionItems from "../../components/RiskAssessment/DiscussionItems";
import ViewAttachments from "../../components/RiskAssessment/ViewAttachments";
import ViewDiscussionItems from "../../components/RiskAssessment/ViewDiscussionItems";

export const minutesOfMeetingInputs: Input[] = [
  {
    steps: [
      {
        inputs: [
          {
            label: "Meeting Title",
            name: "meeting_title",
            type: "text",
            size: "full",
          },
          {
            label: "Description",
            name: "description",
            size: "full",
            type: "textarea",
            aiAssistant: { moduleType: "minutes-of-meeting" },
          },
          {
            label: "Key decisions",
            name: "mom_decisions",
            size: "full",
            type: "textarea",
            optional: true,
          },
          {
            label: "Next steps",
            name: "mom_next_steps",
            size: "full",
            type: "textarea",
            optional: true,
          },
          {
            label: "Action items summary",
            name: "mom_action_items",
            size: "full",
            type: "textarea",
            optional: true,
          },
          {
            label: "Diuration",
            name: "duration",
            size: "half",
            type: "number",
          },
          {
            label: "Meeting date",
            name: "meeting_date",
            size: "half",
            type: "date",
          },
          {
            label: "Status",
            size: "half",
            name: "status",
            type: "select",
            options: [
              { label: "Open", value: "open" },
              { label: "Closed", value: "closed" },
            ],
          },
          {
            label: "Classification",
            size: "half",
            name: "classification",
            type: "select",
            options: [
              { label: "Internal", value: "internal" },
              { label: "External", value: "external" },
            ],
          },
        ],
        title: "Info",
      },
      {
        customAddElement: ({ form, setForm, editForm }) => (
          <DiscussionItems form={form} setForm={setForm} editForm={editForm} />
        ),
        customViewElement: ({ form }) => <ViewDiscussionItems form={form} />,
        title: "Discussion Items",
        customRequiredFunction: (form) =>
          ((form.participants as [])?.length || 0) > 0
            ? ""
            : "Must have at least one participant",
        getTableDataForExport: (viewForm, users) => {
          return [
            {
              title: "Participants",
              headers: ["Name", "Position", "Present"],
              rows:
                (viewForm.participants as { [key: string]: string }[])?.map(
                  (participant) => [
                    users.find((user) => participant.name == user.value)
                      ?.label || "",
                    participant.position || "",
                    participant.present == "true" ? "Yes" : "No",
                  ],
                ) || [],
            },
          ];
        },
      },
      {
        customAddElement: ({ form, setForm, editForm }) => (
          <ParticipantsWithPresent
            form={form}
            setForm={setForm}
            editForm={editForm}
          />
        ),
        customViewElement: ({ form }) => (
          <ViewParticipantsWithPreset form={form} />
        ),
        title: "Participants",
        customRequiredFunction: (form) =>
          ((form.participants as [])?.length || 0) > 0
            ? ""
            : "Must have at least one participant",
        getTableDataForExport: (viewForm, users) => {
          return [
            {
              title: "Participants",
              headers: ["Name", "Position", "Present"],
              rows:
                (viewForm.participants as { [key: string]: string }[])?.map(
                  (participant) => [
                    users.find((user) => participant.name == user.value)
                      ?.label || "",
                    participant.position || "",
                    participant.present == "true" ? "Yes" : "No",
                  ],
                ) || [],
            },
          ];
        },
      },
      {
        customAddElement: ({ form, setForm, editForm }) => (
          <ActionLogs form={form} setForm={setForm} editForm={editForm} />
        ),
        customViewElement: ({ form }) => <ViewActionLogs form={form} />,
        title: "Action Log",
        customRequiredFunction: (form) =>
          ((form.actionLogs as [])?.length || 0) > 0
            ? ""
            : "Must have at least one action log",
        getTableDataForExport: (viewForm, users) => {
          return [
            {
              title: "Action Log",
              headers: ["Task", "Action", "Date", "Responsible"],
              rows:
                (viewForm.actionLogs as { [key: string]: string }[])?.map(
                  (actionLog) => [
                    actionLog.task || "",
                    actionLog.action || "",
                    actionLog.date || "",
                    users.find((user) => actionLog.responsible == user.value)
                      ?.label || "",
                  ],
                ) || [],
            },
          ];
        },
      },
      {
        customAddElement: ({ form, setForm, editForm }) => (
          <Attachments form={form} setForm={setForm} editForm={editForm} />
        ),
        customViewElement: ({ form }) => <ViewAttachments form={form} />,
        title: "Attachments",
        getTableDataForExport: (viewForm, users) => {
          return [
            {
              title: "Attachments",
              headers: ["Document", "Updated by"],
              rows:
                (viewForm.attachments as { [key: string]: string }[])?.map(
                  (attachment) => [
                    (viewForm[attachment.documentRef] as string) || "",
                    users.find((user) => attachment.updatedBy == user.value)
                      ?.label || "",
                  ],
                ) || [],
            },
          ];
        },
      },
    ],
  },
];
