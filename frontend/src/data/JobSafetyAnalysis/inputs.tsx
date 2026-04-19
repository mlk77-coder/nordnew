import ReasonsForJSAInfo from "../../components/ReasonsForJSAInfo";
import Participants from "../../components/RiskAssessment/Participants";
import Sheet from "../../components/RiskAssessment/Sheet";
import SignOffs from "../../components/RiskAssessment/SignOffs";
import ViewParticipants from "../../components/RiskAssessment/ViewParticipants";
import ViewSheet from "../../components/RiskAssessment/ViewSheet";
import ViewSignOffs from "../../components/RiskAssessment/ViewSignOffs";
import { FormType, SheetData } from "../../types/Form";
import { Input } from "../../types/Sidebar";

export const JobSafetyAnalysisInputs: Input[] = [
  {
    steps: [
      {
        inputs: [
          {
            label: "Task / Activity",
            name: "task_activity",
            size: "full",
            type: "textarea",
            aiAssistant: { moduleType: "jsa" },
          },
          {
            label: "Date",
            name: "date",
            size: "half",
            type: "date",
          },
          {
            label: "Permit-to-Work Reference (if founded)",
            name: "permit_to_work_reference",
            size: "half",
            type: "text",
            optional: true,
          },
          {
            label: "JSA Responsible (Name / Signature / Date)",
            name: "jsa_responsible",
            size: "full",
            type: "text",
          },
          {
            label:
              "Contributors (from the list of user and could to add more as visitor)",
            name: "contributors",
            size: "full",
            type: "text",
          },
          {
            subTitle: "Client Information",
            inputs: [
              {
                label: "Client Name",
                name: "client_name",
                size: "full",
                type: "text",
              },
              {
                label: "Client Location",
                name: "client_location",
                size: "full",
                type: "text",
              },
              {
                label: "Contact Person",
                name: "contact_person",
                size: "half",
                type: "text",
              },
              {
                label: "Email Contact Person",
                name: "email_contact_person",
                size: "half",
                type: "text",
              },
              {
                label: "Delivery Method",
                name: "delivery_method",
                size: "full",
                type: "radio",
                options: [
                  { label: "Email", value: "email" },
                  { label: "Hard copy", value: "hard_copy" },
                  { label: "System upload", value: "system_upload" },
                ],
              },
            ],
          },
        ],
        title: "General Information",
      },
      {
        inputs: [
          {
            label: "Reasons for JSA",
            name: "reasons_for_jsa",
            size: "full",
            type: "radio",
            options: [
              { label: "New / unfamiliar task", value: "new_unfamiliar_task" },
              { label: "Mixed teams", value: "mixed_teams" },
              { label: "Changed conditions", value: "changed_conditions" },
              { label: "Previous incidents", value: "previous_incidents" },
              { label: "Audit requirement", value: "audit_requirement" },
            ],
            info: <ReasonsForJSAInfo />,
            infoType: "component",
            showInfoOnView: true,
          },
        ],
        title: "Reasons for JSA",
      },
      {
        customAddElement: ({ form, setForm, editForm }) => (
          <Sheet form={form} setForm={setForm} editForm={editForm} />
        ),
        customViewElement: ({ form }) => <ViewSheet form={form} />,
        title: "Table of Risk assessment",
        customRequiredFunction: (form) => {
          const allSheetsMustHaveRows = (form.sheets as FormType[]).filter(
            (sheet) => (sheet.rows as []).length < 1,
          );

          const eachRowHasValuesInIt = (form.sheets as FormType[]).filter(
            (sheet) =>
              (sheet.rows as []).filter((row) => {
                let err = false;
                Object.values(row).forEach((value) => {
                  if (!value) err = true;
                });
                return err;
              }).length > 0,
          );

          return allSheetsMustHaveRows.length
            ? "Sheet must have at least one row"
            : eachRowHasValuesInIt.length
              ? "Sheet rows must have values in it"
              : "";
        },
        getTableDataForExport: (viewForm) => {
          const sheets = (viewForm.sheets as SheetData[]).map((sheet) => {
            return {
              title: "Table of Risk assessment",
              headers: [
                "ID",
                "Activity",
                "Hazards",
                "People Involved",
                "L (Base)",
                "S (Base)",
                "Risk Score (Base)",
                "Risk Level (Base)",
                "Control Measures",
                "L (Residual)",
                "S (Residual)",
                "Risk Score (Residual)",
                "Risk Level (Residual)",
                "Person Responsible",
              ],
              rows: (sheet.rows?.map((row) => [
                row.id || "",
                row.activity || "",
                row.hazards || "",
                row.peopleInvolved || "",
                row.likelihood || "",
                row.severity || "",
                row.riskScore || "",
                row.riskRating || "",
                row.controlMeasures || "",
                row.residualLikelihood || "",
                row.residualSeverity || "",
                row.residualRiskScore || "",
                row.residualRiskRating || "",
                row.responsiblePerson || "",
              ]) || []) as string[][],
            };
          });
          return sheets;
        },
      },
      {
        customAddElement: ({ form, setForm, editForm }) => (
          <Participants form={form} setForm={setForm} editForm={editForm} />
        ),
        customViewElement: ({ form }) => <ViewParticipants form={form} />,
        title: "Participants",
        customRequiredFunction: (form) =>
          ((form.participants as [])?.length || 0) > 0
            ? ""
            : "Must have at least one participant",
        getTableDataForExport: (viewForm, users) => {
          return [
            {
              title: "Participants",
              headers: ["Name", "Position"],
              rows:
                (viewForm.participants as { [key: string]: string }[])?.map(
                  (participant) => [
                    users.find((user) => participant.name == user.value)
                      ?.label || "",
                    participant.position || "",
                  ],
                ) || [],
            },
          ];
        },
      },
      {
        customAddElement: ({ form, setForm }) => (
          <SignOffs form={form} setForm={setForm} />
        ),
        customViewElement: ({ form }) => <ViewSignOffs form={form} />,
        title: "Sign-offs",
        customRequiredFunction: (form) => {
          const participantsCount = (form.participants as []).length;
          const signOffsCount = Object.keys(form).filter((key) =>
            key.includes("signature"),
          ).length;

          return participantsCount !== signOffsCount
            ? "All participants must have a sign-off"
            : "";
        },
      },
    ],
  },
];
