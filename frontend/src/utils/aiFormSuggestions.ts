import { Dispatch, SetStateAction } from "react";
import { FormType, SheetData } from "../types/Form";

const getRiskRating = (score: number): string => {
  if (score < 6) return "Low";
  if (score < 12) return "Medium";
  return "High";
};

const mapLevelToLS = (text: string): { l: number; s: number } => {
  const t = text.toLowerCase();
  if (t.includes("critical")) return { l: 5, s: 5 };
  if (t.includes("high")) return { l: 4, s: 4 };
  if (t.includes("medium")) return { l: 3, s: 3 };
  return { l: 2, s: 2 };
};

const mapResidualToLS = (text: string): { l: number; s: number } => {
  const t = text.toLowerCase();
  if (t.includes("high")) return { l: 4, s: 3 };
  if (t.includes("medium")) return { l: 3, s: 2 };
  return { l: 1, s: 1 };
};

function enhanceRiskRow(row: Record<string, number | string>) {
  const likelihood = Number(row.likelihood) || 0;
  const severity = Number(row.severity) || 0;
  const riskScore = likelihood * severity;
  const riskRating = getRiskRating(riskScore);
  const residualLikelihood = Number(row.residualLikelihood) || 0;
  const residualSeverity = Number(row.residualSeverity) || 0;
  const residualRiskScore = residualLikelihood * residualSeverity;
  const residualRiskRating = getRiskRating(residualRiskScore);
  return {
    ...row,
    riskScore,
    riskRating,
    residualRiskScore,
    residualRiskRating,
  };
}

function newSheetRow(id: number): Record<string, number | string> {
  return {
    id,
    activity: "",
    hazards: "",
    peopleInvolved: "",
    likelihood: 1,
    severity: 1,
    riskScore: 1,
    riskRating: "Low",
    controlMeasures: "",
    residualLikelihood: 1,
    residualSeverity: 1,
    residualRiskScore: 1,
    residualRiskRating: "Low",
    responsiblePerson: "",
  };
}

export function mergeAiSuggestionsIntoForm(
  moduleType: string,
  fields: Record<string, string>,
  setForm: Dispatch<SetStateAction<FormType>>,
): string[] {
  const applied: string[] = [];

  setForm((prev) => {
    const next: FormType = { ...prev };

    switch (moduleType) {
      case "deviation": {
        if (fields.severity) {
          const sev = fields.severity.toLowerCase();
          if (sev.includes("critical")) {
            next.risk_severity = "high";
            applied.push("risk_severity");
          } else if (["low", "medium", "high"].includes(sev)) {
            next.risk_severity = sev;
            applied.push("risk_severity");
          }
        }
        if (fields.actionTaken) {
          next.action_taken = fields.actionTaken;
          applied.push("action_taken");
        }
        if (fields.rootCause) {
          next.suggested_improvements = fields.rootCause;
          applied.push("suggested_improvements");
        }
        break;
      }
      case "case-investigation": {
        if (fields.lessonLearned) {
          next.lessons_learned = fields.lessonLearned;
          next.key_takeaways = fields.lessonLearned;
          applied.push("lessons_learned", "key_takeaways");
        }
        if (fields.rootCause) {
          next.immediate_causes = fields.rootCause;
          applied.push("immediate_causes");
        }
        if (fields.immediateAction) {
          next.immediate_actions = fields.immediateAction;
          applied.push("immediate_actions");
        }
        if (fields.fiveWhys) {
          next.timeline_of_events = fields.fiveWhys;
          applied.push("timeline_of_events");
        }
        break;
      }
      case "site-monitoring": {
        if (fields.riskLevel) {
          next.monitoring_risk_level = fields.riskLevel;
          applied.push("monitoring_risk_level");
        }
        if (fields.priority) {
          next.monitoring_priority = fields.priority;
          applied.push("monitoring_priority");
        }
        if (fields.correctiveAction) {
          next.recommendations_and_action_plan = fields.correctiveAction;
          applied.push("recommendations_and_action_plan");
        }
        break;
      }
      case "risk-assessment": {
        const prevSheets = (next.sheets as SheetData[]) || [];
        const sheets: SheetData[] = prevSheets.length
          ? [...prevSheets]
          : [{ id: 1, rows: [], nextRowId: 1 }];
        const first = { ...sheets[0] };
        let rows = [...(first.rows || [])];
        let nextRowId = first.nextRowId || 1;
        if (rows.length === 0) {
          rows = [newSheetRow(nextRowId)];
          nextRowId += 1;
        }
        const row = { ...rows[0] } as Record<string, number | string>;
        if (fields.controlMeasures) {
          row.controlMeasures = fields.controlMeasures;
        }
        if (fields.riskLevel) {
          const { l, s } = mapLevelToLS(fields.riskLevel);
          row.likelihood = l;
          row.severity = s;
        }
        if (fields.residualRisk) {
          const { l, s } = mapResidualToLS(fields.residualRisk);
          row.residualLikelihood = l;
          row.residualSeverity = s;
        }
        rows[0] = enhanceRiskRow(row);
        first.rows = rows;
        first.nextRowId = nextRowId;
        sheets[0] = first;
        next.sheets = sheets;
        applied.push("sheets");
        break;
      }
      case "jsa": {
        const prevSheets = (next.sheets as SheetData[]) || [];
        const sheets: SheetData[] = prevSheets.length
          ? [...prevSheets]
          : [{ id: 1, rows: [], nextRowId: 1 }];
        const first = { ...sheets[0] };
        let rows = [...(first.rows || [])];
        let nextRowId = first.nextRowId || 1;
        if (rows.length === 0) {
          rows = [newSheetRow(nextRowId)];
          nextRowId += 1;
        }
        const row = { ...rows[0] } as Record<string, number | string>;
        if (fields.hazards) row.hazards = fields.hazards;
        if (fields.controls || fields.ppe) {
          const c = [fields.controls, fields.ppe ? `PPE: ${fields.ppe}` : ""]
            .filter(Boolean)
            .join("\n\n");
          row.controlMeasures = c;
        }
        rows[0] = enhanceRiskRow(row);
        first.rows = rows;
        first.nextRowId = nextRowId;
        sheets[0] = first;
        next.sheets = sheets;
        applied.push("sheets");
        break;
      }
      case "minutes-of-meeting": {
        if (fields.actionItems) {
          next.mom_action_items = fields.actionItems;
          applied.push("mom_action_items");
        }
        if (fields.decisions) {
          next.mom_decisions = fields.decisions;
          applied.push("mom_decisions");
        }
        if (fields.nextSteps) {
          next.mom_next_steps = fields.nextSteps;
          applied.push("mom_next_steps");
        }
        break;
      }
      case "permit-to-work": {
        if (fields.precautions) {
          next.precautions = fields.precautions;
          applied.push("precautions");
        }
        if (fields.ppe) {
          next.ppe_requirements = fields.ppe;
          applied.push("ppe_requirements");
        }
        if (fields.emergencyProcedure) {
          next.emergency_procedure = fields.emergencyProcedure;
          applied.push("emergency_procedure");
        }
        break;
      }
      default:
        break;
    }

    return next;
  });

  return [...new Set(applied)];
}
