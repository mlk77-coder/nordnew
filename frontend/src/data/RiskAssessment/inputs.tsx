import {
  DrawRounded,
  FileUploadRounded,
  GroupRounded,
  InfoRounded,
  ListRounded,
} from "@mui/icons-material";
import Abbreviations from "../../components/RiskAssessment/Abbreviations";
import Participants from "../../components/RiskAssessment/Participants";
import Sheet from "../../components/RiskAssessment/Sheet";
import SignOffs from "../../components/RiskAssessment/SignOffs";
import ViewAbbreviations from "../../components/RiskAssessment/ViewAbbreviations";
import ViewParticipants from "../../components/RiskAssessment/ViewParticipants";
import ViewSheet from "../../components/RiskAssessment/ViewSheet";
import ViewSignOffs from "../../components/RiskAssessment/ViewSignOffs";
import { FormType, SheetData } from "../../types/Form";
import { Input } from "../../types/Sidebar";

export const riskAssessmentInputs: Input[] = [
  {
    steps: [
      {
        inputs: [
          {
            label: "Document ID",
            name: "document_id",
            type: "text",
            size: "half",
          },
          {
            label: "Title",
            name: "title",
            size: "half",
            type: "text",
          },
          {
            label: "Client",
            name: "client",
            size: "half",
            type: "text",
          },
          {
            label: "Contract",
            name: "contract",
            size: "half",
            type: "text",
          },
          {
            label: "Project manager",
            size: "half",
            name: "project_manager",
            type: "text",
          },
          {
            label: "Revision no.",
            size: "half",
            name: "revision_no",
            type: "text",
          },
          {
            label: "Description / scope",
            name: "description",
            size: "full",
            type: "textarea",
            optional: true,
            aiAssistant: { moduleType: "risk-assessment" },
          },
          {
            label: "Prepared by",
            size: "half",
            name: "prepared_by",
            type: "text",
          },
          {
            label: "Approved by",
            size: "half",
            name: "approved_by",
            type: "text",
          },
        ],
        title: "Info",
        icon: <InfoRounded />,
      },
      {
        customAddElement: ({ form, setForm, editForm }) => (
          <Participants form={form} setForm={setForm} editForm={editForm} />
        ),
        customViewElement: ({ form }) => <ViewParticipants form={form} />,
        title: "Participants",
        icon: <GroupRounded />,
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
        customAddElement: ({ form, setForm, editForm }) => (
          <Abbreviations form={form} setForm={setForm} editForm={editForm} />
        ),
        customViewElement: ({ form }) => <ViewAbbreviations form={form} />,
        title: "Abbreviations",
        icon: <FileUploadRounded />,
        customRequiredFunction: (form) =>
          ((form.abbreviations as [])?.length || 0) > 0
            ? ""
            : "Must have at least one abbreviation",
        getTableDataForExport: (viewForm) => {
          return [
            {
              title: "Abbreviations",
              headers: ["Abbreviation", "Description"],
              rows:
                (viewForm.abbreviations as { [key: string]: string }[])?.map(
                  (abbreviation) => [
                    abbreviation.abbreviation || "",
                    abbreviation.description || "",
                  ],
                ) || [],
            },
          ];
        },
      },
      {
        customAddElement: ({ form, setForm, editForm }) => (
          <Sheet
            form={form}
            setForm={setForm}
            editForm={editForm}
            isMultipleSheets={true}
          />
        ),
        customViewElement: ({ form }) => (
          <ViewSheet form={form} isMultipleSheets={true} />
        ),
        title: "Sheets",
        icon: <ListRounded />,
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
            ? "All sheets must have at least one row"
            : eachRowHasValuesInIt.length
              ? "All sheets rows must have values in it"
              : "";
        },
        getTableDataForExport: (viewForm) => {
          const sheets = (viewForm.sheets as SheetData[]).map(
            (sheet, index) => {
              return {
                title: "Sheet " + (index + 1),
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
            },
          );
          return sheets;
        },
      },
      {
        customAddElement: ({ form, setForm, editForm }) => (
          <SignOffs form={form} setForm={setForm} editForm={editForm} />
        ),
        customViewElement: ({ form }) => <ViewSignOffs form={form} />,
        title: "Sign-offs",
        icon: <DrawRounded />,
        customRequiredFunction: (form) => {
          const participantsCount = (form.participants as []).length;
          const signOffsCount = Object.entries(form).filter(([key, value]) =>
            key.includes("signature") && value ? true : false,
          ).length;

          return participantsCount !== signOffsCount
            ? "All participants must have a sign-off"
            : "";
        },
      },
    ],
  },
];
