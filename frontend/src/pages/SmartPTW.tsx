import { useState, useContext, useEffect, useMemo } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  CircularProgress,
  Alert,
  Autocomplete,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../API_URL";
import { TokenContext } from "../context/TokenContext";
import { AlertContext } from "../context/AlertContext";

interface WorkType {
  id: string;
  icon: string;
  name: string;
  iso: string;
  color: string;
  questions: string[];
}

interface Question {
  id: string;
  text: string;
  clause: string;
}

interface AIResult {
  risk: string;
  type: string;
  gasTest: boolean;
  loto: boolean;
  hazards: string[];
  controls: string[];
  ppe: string[];
  iso: string[];
  extra: string[];
}

interface User {
  id: number;
  fullname: string;
  email: string;
}

const workTypes: WorkType[] = [
  {
    id: "hot-work",
    icon: "🔥",
    name: "Hot Work",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#E85D04",
    questions: [
      "hotWorkPermit",
      "combustibleRemoved",
      "fireExtinguisher",
      "fireWatch",
      "explosiveCheck",
      "ventilation",
      "fireResistantPPE",
    ],
  },
  {
    id: "electrical",
    icon: "⚡",
    name: "Electrical Work",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#D97706",
    questions: [
      "lotoImplemented",
      "equipmentInspected",
      "safetyZones",
      "insulatingPPE",
      "groundingMonitored",
      "wetConditionsAvoided",
      "emergencyTraining",
    ],
  },
  {
    id: "high-voltage",
    icon: "⚡🔌",
    name: "Working Near High Voltage Equipment",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#DC2626",
    questions: [
      "hvPowerSecured",
      "hvTestEquipment",
      "hvAreaDemarcated",
      "hvInsulatingPPE",
      "hvSafeDistance",
      "hvSafetyGuard",
      "hvTraining",
    ],
  },
  {
    id: "height",
    icon: "🪜",
    name: "Work at Height",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#2563EB",
    questions: [
      "wahRiskAssessment",
      "wahEquipmentChecked",
      "wahFallPrevention",
      "wahAreaDemarcated",
      "wahPPE",
      "wahToolsSecured",
      "wahRescuePlan",
    ],
  },
  {
    id: "confined",
    icon: "⚠️",
    name: "Working in Confined Spaces",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#7C3AED",
    questions: [
      "csHazardsIdentified",
      "csGasTesting",
      "csVentilation",
      "csSentryAttendant",
      "csRescuePlan",
      "csCommunication",
      "csAppropiatePPE",
    ],
  },
  {
    id: "lifting",
    icon: "🏗️",
    name: "Lifting Operations",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#059669",
    questions: [
      "loLiftingPlan",
      "loEquipmentCertified",
      "loOperatorCertified",
      "loAccessoriesInspected",
      "loLoadCapacity",
      "loGroundConditions",
      "loAreaBarricaded",
    ],
  },
  {
    id: "public-area",
    icon: "🚧👷",
    name: "Construction Near Public Areas",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#F59E0B",
    questions: [
      "paPermitsObtained",
      "paBarriersInstalled",
      "paTrafficControl",
      "paFallingObjects",
      "paNoiseDust",
      "paWaterSafety",
      "paWorkerTraining",
    ],
  },
  {
    id: "blasting",
    icon: "💥",
    name: "Rock Blasting",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#991B1B",
    questions: [
      "rbPermitsObtained",
      "rbSafetyZones",
      "rbExplosivesStored",
      "rbWeatherAssessed",
      "rbEquipmentCondition",
      "rbPPE",
      "rbMonitoring",
    ],
  },
  {
    id: "excavation",
    icon: "⛏️",
    name: "Excavation on Construction Site",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#92400E",
    questions: [
      "exSiteExamined",
      "exAreaMarked",
      "exSoilStability",
      "exWeatherAssessed",
      "exPPE",
      "exCommunication",
      "exMonitoring",
    ],
  },
  {
    id: "concrete",
    icon: "🧱",
    name: "Concrete Work on Construction Site",
    iso: "ISO 45001 Cl. 8.1.1",
    color: "#78716C",
    questions: [
      "cwEquipmentInspected",
      "cwAreaPrepared",
      "cwPPE",
      "cwWorkerTraining",
      "cwSkinContact",
      "cwVibrationControl",
      "cwAreaMaintenance",
    ],
  },
  {
    id: "dust-handling",
    icon: " 💨",
    name: "Dust Handling",
    iso: "ISO 45001 Cl. 8.1.4",
    color: "#6B7280",
    questions: [
      "dhVentilationEquipment",
      "dhAirQuality",
      "dhAreaDelimited",
      "dhRespiratoryProtection",
      "dhWorkerTraining",
      "dhDustMinimization",
      "dhDustRemoval",
    ],
  },
  {
    id: "hazardous-chemicals",
    icon: "☣️",
    name: "Handling Hazardous Chemicals",
    iso: "ISO 45001 Cl. 8.1.4",
    color: "#B91C1C",
    questions: [
      "hcSDSAvailable",
      "hcVentilationIgnition",
      "hcEmergencyEquipment",
      "hcPPE",
      "hcWorkerTraining",
      "hcContainerCheck",
      "hcWasteDisposal",
    ],
  },
];

const questions: Record<string, Question> = {
  // Hot Work specific questions
  hotWorkPermit: {
    id: "hotWorkPermit",
    text: "Has a hot work permit been issued and signed?",
    clause: "ISO 45001 Cl. 8.1.1 — Hot Work",
  },
  combustibleRemoved: {
    id: "combustibleRemoved",
    text: "Have combustible materials been removed or adequately shielded?",
    clause: "ISO 45001 Cl. 8.1.1 — Hot Work",
  },
  fireExtinguisher: {
    id: "fireExtinguisher",
    text: "Is fire extinguishing equipment available and verified functional?",
    clause: "ISO 45001 Cl. 8.1.1 — Hot Work",
  },
  fireWatch: {
    id: "fireWatch",
    text: "Has a fire watch been assigned during the entire operation and for at least 30 minutes after completion?",
    clause: "ISO 45001 Cl. 8.1.1 — Hot Work",
  },
  explosiveCheck: {
    id: "explosiveCheck",
    text: "Has the area been checked for explosive atmosphere (gas, vapor, or dust)?",
    clause: "ISO 45001 Cl. 8.1.1 — Hot Work",
  },
  ventilation: {
    id: "ventilation",
    text: "Is adequate ventilation provided to manage fumes and gases?",
    clause: "ISO 45001 Cl. 8.1.1 — Hot Work",
  },
  fireResistantPPE: {
    id: "fireResistantPPE",
    text: "Are workers wearing fire-resistant PPE (clothing, gloves, face shield)?",
    clause: "ISO 45001 Cl. 8.1.1 — Hot Work",
  },
  
  // Electrical Work specific questions
  lotoImplemented: {
    id: "lotoImplemented",
    text: "Has power been turned off and lockout-tagout (LOTO) procedures implemented before starting work?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  equipmentInspected: {
    id: "equipmentInspected",
    text: "Have all electrical equipment and tools been inspected and verified to be in good condition?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  safetyZones: {
    id: "safetyZones",
    text: "Have safety zones with warning signs been established to protect others?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  insulatingPPE: {
    id: "insulatingPPE",
    text: "Are workers wearing insulating gloves, boots, safety glasses, and fire-resistant clothing?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  groundingMonitored: {
    id: "groundingMonitored",
    text: "Are grounding and insulation levels continuously monitored in the work area?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  wetConditionsAvoided: {
    id: "wetConditionsAvoided",
    text: "Is work being avoided in wet or damp conditions to reduce the risk of electric shock?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  emergencyTraining: {
    id: "emergencyTraining",
    text: "Have all workers been trained in emergency procedures for electrical accidents?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  
  // High Voltage specific questions
  hvPowerSecured: {
    id: "hvPowerSecured",
    text: "Has the power source been switched off and secured (locked and tagged) before work starts?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  hvTestEquipment: {
    id: "hvTestEquipment",
    text: "Is test equipment to confirm absence of voltage available and in good condition?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  hvAreaDemarcated: {
    id: "hvAreaDemarcated",
    text: "Is the work area demarcated to prevent unauthorized access?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  hvInsulatingPPE: {
    id: "hvInsulatingPPE",
    text: "Are approved insulating gloves, boots, face shield, and flame-resistant clothing available and in use?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  hvSafeDistance: {
    id: "hvSafeDistance",
    text: "Is a safe distance maintained from high voltage lines and equipment?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  hvSafetyGuard: {
    id: "hvSafetyGuard",
    text: "Is there a designated safety guard to monitor the work?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  hvTraining: {
    id: "hvTraining",
    text: "Have workers been trained in working near high-voltage equipment and emergency procedures?",
    clause: "ISO 45001 Cl. 8.1.1 — Electrical Safety",
  },
  
  // Confined Space specific questions
  csHazardsIdentified: {
    id: "csHazardsIdentified",
    text: "Have specific hazards been identified (oxygen deficiency, toxic gases, risk of flooding)?",
    clause: "ISO 45001 Cl. 8.1.1 — Confined Space",
  },
  csGasTesting: {
    id: "csGasTesting",
    text: "Has gas testing been completed before entry (oxygen, flammable gases, toxic gases)?",
    clause: "ISO 45001 Cl. 8.1.1 — Confined Space",
  },
  csVentilation: {
    id: "csVentilation",
    text: "Is ventilation equipment available and working properly?",
    clause: "ISO 45001 Cl. 8.1.1 — Confined Space",
  },
  csSentryAttendant: {
    id: "csSentryAttendant",
    text: "Is there a dedicated sentry/attendant outside for quick response in case of emergencies?",
    clause: "ISO 45001 Cl. 8.1.1 — Confined Space",
  },
  csRescuePlan: {
    id: "csRescuePlan",
    text: "Has a specific rescue plan been prepared for the confined space?",
    clause: "ISO 45001 Cl. 8.1.1 — Confined Space",
  },
  csCommunication: {
    id: "csCommunication",
    text: "Is there a clear line of communication established between personnel inside and outside?",
    clause: "ISO 45001 Cl. 8.1.1 — Confined Space",
  },
  csAppropiatePPE: {
    id: "csAppropiatePPE",
    text: "Are all personnel wearing appropriate PPE (helmet, respirator, harness, gloves, non-slip shoes)?",
    clause: "ISO 45001 Cl. 8.1.1 — Confined Space",
  },
  
  // Work at Height specific questions
  wahRiskAssessment: {
    id: "wahRiskAssessment",
    text: "Has a detailed risk assessment been performed and necessary permits obtained?",
    clause: "ISO 45001 Cl. 8.1.1 — Work at Height",
  },
  wahEquipmentChecked: {
    id: "wahEquipmentChecked",
    text: "Have ladders, scaffolding, and lifting equipment been checked for damage and stability?",
    clause: "ISO 45001 Cl. 8.1.1 — Work at Height",
  },
  wahFallPrevention: {
    id: "wahFallPrevention",
    text: "Have fall prevention systems (harnesses, ropes, anchor points) been inspected and are in good condition?",
    clause: "ISO 45001 Cl. 8.1.1 — Work at Height",
  },
  wahAreaDemarcated: {
    id: "wahAreaDemarcated",
    text: "Is the work area demarcated and marked, with safe access routes ensured?",
    clause: "ISO 45001 Cl. 8.1.1 — Work at Height",
  },
  wahPPE: {
    id: "wahPPE",
    text: "Are all workers wearing appropriate PPE (helmet, harness, safety shoes)?",
    clause: "ISO 45001 Cl. 8.1.1 — Work at Height",
  },
  wahToolsSecured: {
    id: "wahToolsSecured",
    text: "Have all tools been secured to prevent falling objects?",
    clause: "ISO 45001 Cl. 8.1.1 — Work at Height",
  },
  wahRescuePlan: {
    id: "wahRescuePlan",
    text: "Are rescue plans and trained rescue personnel available on site?",
    clause: "ISO 45001 Cl. 8.1.1 — Work at Height",
  },
  
  // Lifting Operations specific questions
  loLiftingPlan: {
    id: "loLiftingPlan",
    text: "Has a lifting plan been prepared and reviewed, with required permits obtained?",
    clause: "ISO 45001 Cl. 8.1.1 — Lifting Operations",
  },
  loEquipmentCertified: {
    id: "loEquipmentCertified",
    text: "Have equipment certifications been verified and are up to date?",
    clause: "ISO 45001 Cl. 8.1.1 — Lifting Operations",
  },
  loOperatorCertified: {
    id: "loOperatorCertified",
    text: "Do the operator and riggers have valid certifications?",
    clause: "ISO 45001 Cl. 8.1.1 — Lifting Operations",
  },
  loAccessoriesInspected: {
    id: "loAccessoriesInspected",
    text: "Have slings, shackles, and lifting accessories been inspected and confirmed suitable?",
    clause: "ISO 45001 Cl. 8.1.1 — Lifting Operations",
  },
  loLoadCapacity: {
    id: "loLoadCapacity",
    text: "Has the load weight been confirmed to be within crane capacity?",
    clause: "ISO 45001 Cl. 8.1.1 — Lifting Operations",
  },
  loGroundConditions: {
    id: "loGroundConditions",
    text: "Have ground conditions been verified to support the crane and load?",
    clause: "ISO 45001 Cl. 8.1.1 — Lifting Operations",
  },
  loAreaBarricaded: {
    id: "loAreaBarricaded",
    text: "Is the work area barricaded with signage, and are spotters in place with clear communication?",
    clause: "ISO 45001 Cl. 8.1.1 — Lifting Operations",
  },
  
  // Construction Near Public Areas specific questions
  paPermitsObtained: {
    id: "paPermitsObtained",
    text: "Have all necessary permits been obtained, and have nearby institutions (schools, hospitals) been informed about the work schedule?",
    clause: "ISO 45001 Cl. 8.1.1 — Public Area Construction",
  },
  paBarriersInstalled: {
    id: "paBarriersInstalled",
    text: "Are barriers, fences, and signs installed to segregate pedestrians and create safe walkways?",
    clause: "ISO 45001 Cl. 8.1.1 — Public Area Construction",
  },
  paTrafficControl: {
    id: "paTrafficControl",
    text: "Are traffic control measures and spotters in place to manage vehicles and pedestrians safely?",
    clause: "ISO 45001 Cl. 8.1.1 — Public Area Construction",
  },
  paFallingObjects: {
    id: "paFallingObjects",
    text: "Have measures been implemented to prevent falling objects (nets, overhead protection, secured tools)?",
    clause: "ISO 45001 Cl. 8.1.1 — Public Area Construction",
  },
  paNoiseDust: {
    id: "paNoiseDust",
    text: "Are noise and dust levels being monitored and minimized to avoid disruption to nearby sensitive areas?",
    clause: "ISO 45001 Cl. 8.1.1 — Public Area Construction",
  },
  paWaterSafety: {
    id: "paWaterSafety",
    text: "For work near water, are life jackets, rescue equipment, and fall prevention barriers in place?",
    clause: "ISO 45001 Cl. 8.1.1 — Public Area Construction",
  },
  paWorkerTraining: {
    id: "paWorkerTraining",
    text: "Have all workers been trained in public safety protocols and emergency response procedures?",
    clause: "ISO 45001 Cl. 8.1.1 — Public Area Construction",
  },
  
  // Rock Blasting specific questions
  rbPermitsObtained: {
    id: "rbPermitsObtained",
    text: "Have necessary permits for blasting been obtained, and have nearby buildings, pipelines, and cables been identified?",
    clause: "ISO 45001 Cl. 8.1.1 — Blasting Safety",
  },
  rbSafetyZones: {
    id: "rbSafetyZones",
    text: "Have safety zones been established with clear signage to keep unauthorized personnel out?",
    clause: "ISO 45001 Cl. 8.1.1 — Blasting Safety",
  },
  rbExplosivesStored: {
    id: "rbExplosivesStored",
    text: "Have explosives been stored in a safe and approved manner?",
    clause: "ISO 45001 Cl. 8.1.1 — Blasting Safety",
  },
  rbWeatherAssessed: {
    id: "rbWeatherAssessed",
    text: "Have weather conditions been assessed to ensure safe blasting operations?",
    clause: "ISO 45001 Cl. 8.1.1 — Blasting Safety",
  },
  rbEquipmentCondition: {
    id: "rbEquipmentCondition",
    text: "Is all blasting equipment in good condition, and are manufacturer instructions being followed?",
    clause: "ISO 45001 Cl. 8.1.1 — Blasting Safety",
  },
  rbPPE: {
    id: "rbPPE",
    text: "Are workers wearing appropriate PPE (helmet, hearing protection, safety glasses, dust mask)?",
    clause: "ISO 45001 Cl. 8.1.1 — Blasting Safety",
  },
  rbMonitoring: {
    id: "rbMonitoring",
    text: "Will vibrations and noise levels be monitored during blasting, and will an area inspection be conducted after blasting?",
    clause: "ISO 45001 Cl. 8.1.1 — Blasting Safety",
  },
  
  // Excavation specific questions
  exSiteExamined: {
    id: "exSiteExamined",
    text: "Has the site been examined for existing underground infrastructure (pipes, cables), and have necessary permits been obtained?",
    clause: "ISO 45001 Cl. 8.1.1 — Excavation Safety",
  },
  exAreaMarked: {
    id: "exAreaMarked",
    text: "Has the excavation area been clearly marked with barriers to restrict access?",
    clause: "ISO 45001 Cl. 8.1.1 — Excavation Safety",
  },
  exSoilStability: {
    id: "exSoilStability",
    text: "Has a soil stability assessment been conducted, and are shoring or sloping measures in place to prevent collapse?",
    clause: "ISO 45001 Cl. 8.1.1 — Excavation Safety",
  },
  exWeatherAssessed: {
    id: "exWeatherAssessed",
    text: "Have weather conditions been assessed that may affect excavation work?",
    clause: "ISO 45001 Cl. 8.1.1 — Excavation Safety",
  },
  exPPE: {
    id: "exPPE",
    text: "Are workers wearing appropriate PPE (helmet, reflective vest, safety boots, gloves, dust mask)?",
    clause: "ISO 45001 Cl. 8.1.1 — Excavation Safety",
  },
  exCommunication: {
    id: "exCommunication",
    text: "Is effective communication maintained between machine operators and ground crew?",
    clause: "ISO 45001 Cl. 8.1.1 — Excavation Safety",
  },
  exMonitoring: {
    id: "exMonitoring",
    text: "Is the excavation area continuously monitored for potential hazards and secured from hazardous materials?",
    clause: "ISO 45001 Cl. 8.1.1 — Excavation Safety",
  },
  
  // Concrete Work specific questions
  cwEquipmentInspected: {
    id: "cwEquipmentInspected",
    text: "Has all equipment been inspected and approved for use, and is formwork correctly installed and stabilized?",
    clause: "ISO 45001 Cl. 8.1.1 — Concrete Safety",
  },
  cwAreaPrepared: {
    id: "cwAreaPrepared",
    text: "Is the work area cleared and prepared, with emergency equipment (eyewash, first aid kit) available?",
    clause: "ISO 45001 Cl. 8.1.1 — Concrete Safety",
  },
  cwPPE: {
    id: "cwPPE",
    text: "Are workers wearing appropriate PPE (helmet, safety shoes, chemical-resistant gloves, safety glasses or face shield, respiratory protection)?",
    clause: "ISO 45001 Cl. 8.1.1 — Concrete Safety",
  },
  cwWorkerTraining: {
    id: "cwWorkerTraining",
    text: "Have workers been trained in safe concrete handling and ergonomic lifting techniques?",
    clause: "ISO 45001 Cl. 8.1.1 — Concrete Safety",
  },
  cwSkinContact: {
    id: "cwSkinContact",
    text: "Is direct skin contact with fresh concrete avoided, and is immediate rinsing available for accidental contact?",
    clause: "ISO 45001 Cl. 8.1.1 — Concrete Safety",
  },
  cwVibrationControl: {
    id: "cwVibrationControl",
    text: "Are vibration-damping gloves used when handling concrete vibrators, and are regular breaks taken to reduce ergonomic strain?",
    clause: "ISO 45001 Cl. 8.1.1 — Concrete Safety",
  },
  cwAreaMaintenance: {
    id: "cwAreaMaintenance",
    text: "Is the work area kept clean and free of obstacles, and are all equipment checked regularly for proper operation?",
    clause: "ISO 45001 Cl. 8.1.1 — Concrete Safety",
  },
  
  // Dust Handling specific questions
  dhVentilationEquipment: {
    id: "dhVentilationEquipment",
    text: "Is ventilation equipment and dust collectors installed and functioning correctly?",
    clause: "ISO 45001 Cl. 8.1.4 — Dust Safety",
  },
  dhAirQuality: {
    id: "dhAirQuality",
    text: "Has the air quality in the work area been evaluated for levels of particles?",
    clause: "ISO 45001 Cl. 8.1.4 — Dust Safety",
  },
  dhAreaDelimited: {
    id: "dhAreaDelimited",
    text: "Is the work area delimited to reduce dust spread to nearby areas?",
    clause: "ISO 45001 Cl. 8.1.4 — Dust Safety",
  },
  dhRespiratoryProtection: {
    id: "dhRespiratoryProtection",
    text: "Are workers using appropriate respiratory protection (e.g., P3 filter), safety glasses, gloves, and covering clothing?",
    clause: "ISO 45001 Cl. 8.1.4 — Dust Safety",
  },
  dhWorkerTraining: {
    id: "dhWorkerTraining",
    text: "Have workers been trained in the risks of dust exposure?",
    clause: "ISO 45001 Cl. 8.1.4 — Dust Safety",
  },
  dhDustMinimization: {
    id: "dhDustMinimization",
    text: "Are dust-generating activities minimized using wet methods and continuous ventilation?",
    clause: "ISO 45001 Cl. 8.1.4 — Dust Safety",
  },
  dhDustRemoval: {
    id: "dhDustRemoval",
    text: "Is dust removed using suitable equipment (industrial vacuum cleaners), and is the work area thoroughly cleaned after completion?",
    clause: "ISO 45001 Cl. 8.1.4 — Dust Safety",
  },
  
  // Hazardous Chemicals specific questions
  hcSDSAvailable: {
    id: "hcSDSAvailable",
    text: "Are Safety Data Sheets (SDS) available and reviewed for all chemicals, and have necessary permits been obtained?",
    clause: "ISO 45001 Cl. 8.1.4 — Chemical Safety",
  },
  hcVentilationIgnition: {
    id: "hcVentilationIgnition",
    text: "Is the work area well-ventilated and free from ignition sources, with clear segregation of incompatible materials?",
    clause: "ISO 45001 Cl. 8.1.4 — Chemical Safety",
  },
  hcEmergencyEquipment: {
    id: "hcEmergencyEquipment",
    text: "Are emergency exits, eyewash stations, and spill kits accessible and clearly marked?",
    clause: "ISO 45001 Cl. 8.1.4 — Chemical Safety",
  },
  hcPPE: {
    id: "hcPPE",
    text: "Are workers wearing appropriate PPE (gloves, goggles, respirators, aprons) suitable for the chemicals being handled?",
    clause: "ISO 45001 Cl. 8.1.4 — Chemical Safety",
  },
  hcWorkerTraining: {
    id: "hcWorkerTraining",
    text: "Have workers been trained in handling hazardous chemicals, spill response, and emergency procedures?",
    clause: "ISO 45001 Cl. 8.1.4 — Chemical Safety",
  },
  hcContainerCheck: {
    id: "hcContainerCheck",
    text: "Are chemical containers checked for leaks or damage, and are safe transfer and handling procedures being followed?",
    clause: "ISO 45001 Cl. 8.1.4 — Chemical Safety",
  },
  hcWasteDisposal: {
    id: "hcWasteDisposal",
    text: "Is chemical waste disposed of according to regulations, and are all equipment cleaned and stored properly after use?",
    clause: "ISO 45001 Cl. 8.1.4 — Chemical Safety",
  },
  
  // Generic questions (kept for backward compatibility)
  confined: {
    id: "confined",
    text: "Is the work in a confined space or enclosed area?",
    clause: "ISO 45001 Cl. 8.1.1 — Confined Space",
  },
  flammable: {
    id: "flammable",
    text: "Are there flammable materials near the work site?",
    clause: "ISO 45001 Cl. 8.1.1 — Hot Work",
  },
  height: {
    id: "height",
    text: "Is the height above ground more than 2 meters?",
    clause: "ISO 45001 Cl. 8.1.1 — Working at Height",
  },
  loto: {
    id: "loto",
    text: "Does the work require energy isolation (LOTO)?",
    clause: "ISO 45001 Cl. 8.1.1 — LOTO",
  },
  chemicals: {
    id: "chemicals",
    text: "Does the work involve hazardous chemicals?",
    clause: "ISO 45001 Cl. 8.1.4 — Hazardous Substances",
  },
  contractor: {
    id: "contractor",
    text: "Is the work performed by an external contractor?",
    clause: "ISO 45001 Cl. 8.1.4 — Contractor Management",
  },
};

const SmartPTW = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const tokenContext = useContext(TokenContext);
  const alertContext = useContext(AlertContext);

  const token = tokenContext?.token;
  const activeProject = tokenContext?.activeProject;
  const showAlert = alertContext?.showAlert;

  const [activeStep, setActiveStep] = useState(0);
  const [selectedWorkType, setSelectedWorkType] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AIResult | null>(null);
  const [savedPTWId, setSavedPTWId] = useState<string | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [formData, setFormData] = useState({
    workDescription: "",
    location: "",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
    startTime: "08:00",
    endTime: "17:00",
    responsiblePerson: "",
    workerCount: "",
    answers: {} as Record<string, string>,
  });

  const steps = useMemo(
    () => [
      t("sds.ptw.step_work_type_label"),
      t("sds.ptw.step_details_label"),
      t("sds.ptw.step_ai_review_label"),
      t("sds.ptw.step_confirm_label"),
    ],
    [t],
  );

  // Fetch users when component mounts
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        if (Array.isArray(data)) {
          setUsers(data);
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    if (token) {
      fetchUsers();
    }
  }, [token]);

  const handleWorkTypeSelect = (typeId: string) => {
    setSelectedWorkType(typeId);
  };

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
    }));
  };

  const isStep1Valid = () => {
    const hasDescription = formData.workDescription.trim().length > 10;
    const hasLocation = formData.location.trim() !== "";
    const hasResponsible = formData.responsiblePerson.trim() !== "" || selectedUser !== null;
    const hasStartDate = formData.startDate !== "";
    
    // Check if all safety questions for the selected work type are answered
    const allQuestionsAnswered = selectedWork?.questions.every(
      (qId) => formData.answers[qId] && formData.answers[qId] !== ""
    ) ?? false;
    
    return hasDescription && hasLocation && hasResponsible && hasStartDate && allQuestionsAnswered;
  };

  const runAIAnalysis = async () => {
    setLoading(true);
    handleNext();

    try {
      const response = await fetch(`${API_BASE_URL}/permit-to-work/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          permitType: selectedWorkType,
          workDescription: formData.workDescription,
          location: formData.location,
          answers: formData.answers,
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        showAlert?.(data.message || t("sds.ptw.alert_ai_failed"), "error");
        setActiveStep(1);
        return;
      }

      if (data.success && data.analysis) {
        setAiResult(data.analysis);
      }
    } catch (error) {
      console.error("AI Analysis error:", error);
      showAlert?.(t("sds.ptw.alert_ai_failed"), "error");
    } finally {
      setLoading(false);
    }
  };

  const savePermit = async () => {
    try {
      const permitData = {
        workType: selectedWorkType,
        ...formData,
        aiAnalysis: aiResult,
      };

      const response = await fetch(
        `${API_BASE_URL}/permit-to-work?projectId=${activeProject?.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            data: JSON.stringify(permitData),
            aiAnalysis: aiResult,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSavedPTWId(data.permitId);
        showAlert?.(data.message, "success");
        handleNext();
      } else {
        showAlert?.(data.message, "error");
      }
    } catch (error) {
      console.error("Save error:", error);
      showAlert?.(t("sds.ptw.alert_save_failed"), "error");
    }
  };

  const resetForm = () => {
    setActiveStep(0);
    setSelectedWorkType(null);
    setAiResult(null);
    setSavedPTWId(null);
    setSelectedUser(null);
    setFormData({
      workDescription: "",
      location: "",
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
      startTime: "08:00",
      endTime: "17:00",
      responsiblePerson: "",
      workerCount: "",
      answers: {},
    });
  };

  const getRiskColor = (risk: string) => {
    const colors: Record<string, string> = {
      Low: "#10B981",
      Medium: "#F59E0B",
      High: "#EF4444",
      Critical: "#991B1B",
    };
    return colors[risk] || "#6B7280";
  };

  const selectedWork = workTypes.find((w) => w.id === selectedWorkType);

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", p: 3 }}>
      {/* Header */}
      <Card sx={{ mb: 3, bgcolor: "#172E4E", color: "white" }}>
        <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              bgcolor: "rgba(54,211,153,0.15)",
              border: "1px solid rgba(54,211,153,0.3)",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
            }}
          >
            🛡️
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" fontWeight={600}>
              {t("sds.ptw.title")}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              {t("sds.ptw.subtitle")}
            </Typography>
          </Box>
          <Chip
            label={t("sds.ptw.brand_chip")}
            size="small"
            sx={{
              bgcolor: "rgba(54,211,153,0.15)",
              color: "#36D399",
              border: "1px solid rgba(54,211,153,0.3)",
            }}
          />
        </CardContent>
      </Card>

      {/* Progress */}
      <LinearProgress
        variant="determinate"
        value={(activeStep / 3) * 100}
        sx={{ mb: 3, height: 6, borderRadius: 1, bgcolor: "#E2E8F0" }}
      />

      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Step 0: Work Type Selection */}
      {activeStep === 0 && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight={600}>
              {t("sds.ptw.work_type_question")}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              {t("sds.ptw.work_type_description")}
            </Typography>

            <Grid container spacing={2}>
              {workTypes.map((type) => (
                <Grid item xs={12} sm={6} md={4} key={type.id}>
                  <Card
                    sx={{
                      cursor: "pointer",
                      border: 2,
                      borderColor:
                        selectedWorkType === type.id
                          ? type.color
                          : "transparent",
                      bgcolor:
                        selectedWorkType === type.id
                          ? `${type.color}10`
                          : "white",
                      transition: "all 0.2s",
                      "&:hover": {
                        borderColor: type.color,
                        transform: "translateY(-2px)",
                      },
                    }}
                    onClick={() => handleWorkTypeSelect(type.id)}
                  >
                    <CardContent sx={{ textAlign: "center" }}>
                      {selectedWorkType === type.id && (
                        <Box
                          sx={{
                            position: "absolute",
                            top: 8,
                            right: 8,
                            fontSize: 16,
                          }}
                        >
                          ✅
                        </Box>
                      )}
                      <Typography sx={{ fontSize: 36, mb: 1 }}>
                        {type.icon}
                      </Typography>
                      <Typography variant="subtitle2" fontWeight={600}>
                        {type.name}
                      </Typography>
                      <Chip
                        label={type.iso}
                        size="small"
                        sx={{ mt: 1, fontSize: 9 }}
                      />
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
              <Button
                variant="contained"
                onClick={handleNext}
                disabled={!selectedWorkType}
                sx={{
                  bgcolor: "#172E4E",
                  color: "white",
                  px: 3,
                  py: 1.2,
                  fontSize: 14,
                  fontWeight: 600,
                  "&:hover": {
                    bgcolor: "#1e3a5f",
                  },
                  "&:disabled": {
                    bgcolor: "#E2E8F0",
                    color: "#94A3B8",
                  },
                }}
              >
                {t("sds.ptw.next_arrow")}
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Step 1: Details */}
      {activeStep === 1 && selectedWork && (
        <Card>
          <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
              <Typography sx={{ fontSize: 32 }}>{selectedWork.icon}</Typography>
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  {selectedWork.name}
                </Typography>
                <Chip label={selectedWork.iso} size="small" />
              </Box>
            </Box>

            <TextField
              fullWidth
              multiline
              rows={3}
              label={t("sds.ptw.field_work_description")}
              placeholder={t("sds.ptw.work_description_placeholder")}
              value={formData.workDescription}
              onChange={(e) =>
                handleInputChange("workDescription", e.target.value)
              }
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label={t("sds.ptw.field_location")}
              placeholder={t("sds.ptw.location_placeholder")}
              value={formData.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              sx={{ mb: 2 }}
            />

            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label={t("sds.ptw.field_start_date")}
                  value={formData.startDate}
                  onChange={(e) => handleInputChange("startDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label={t("sds.ptw.field_end_date")}
                  value={formData.endDate}
                  onChange={(e) => handleInputChange("endDate", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="time"
                  label={t("sds.ptw.field_start_time")}
                  value={formData.startTime}
                  onChange={(e) => handleInputChange("startTime", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="time"
                  label={t("sds.ptw.field_end_time")}
                  value={formData.endTime}
                  onChange={(e) => handleInputChange("endTime", e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  options={users}
                  getOptionLabel={(option) => option.fullname}
                  value={selectedUser}
                  onChange={(_event, newValue) => {
                    setSelectedUser(newValue);
                    handleInputChange("responsiblePerson", newValue?.fullname || "");
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={t("sds.ptw.field_responsible")}
                      placeholder={t("sds.ptw.responsible_select_placeholder")}
                    />
                  )}
                  renderOption={(props, option) => (
                    <Box component="li" {...props}>
                      <Box>
                        <Typography variant="body2">{option.fullname}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {option.email}
                        </Typography>
                      </Box>
                    </Box>
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label={t("sds.ptw.field_workers")}
                  placeholder={t("sds.ptw.worker_count_placeholder")}
                  value={formData.workerCount}
                  onChange={(e) =>
                    handleInputChange("workerCount", e.target.value)
                  }
                />
              </Grid>
            </Grid>

            <Typography
              variant="subtitle2"
              fontWeight={600}
              sx={{ 
                mt: 3, 
                mb: 2,
                pb: 1,
                borderBottom: "1px solid #E2E8F0",
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}
            >
              {t("sds.ptw.safety_questions")}
            </Typography>

            {selectedWork.questions.map((qId) => {
              const q = questions[qId];
              return (
                <Card key={qId} sx={{ mb: 2, bgcolor: "#F8FAFC", border: "0.5px solid #E2E8F0" }}>
                  <CardContent>
                    <Typography variant="body2" fontWeight={500} gutterBottom>
                      {q.text}
                    </Typography>
                    <Chip 
                      label={q.clause} 
                      size="small" 
                      sx={{ 
                        mb: 1.5,
                        fontSize: 9,
                        bgcolor: "#EFF6FF",
                        color: "#2563EB",
                        border: "0.5px solid #BFDBFE"
                      }} 
                    />
                    <FormControl component="fieldset">
                      <RadioGroup
                        row
                        value={formData.answers[qId] || ""}
                        onChange={(e) => handleAnswerChange(qId, e.target.value)}
                      >
                        <FormControlLabel
                          value="yes"
                          control={<Radio size="small" />}
                          label={t("sds.ptw.yes")}
                        />
                        <FormControlLabel
                          value="no"
                          control={<Radio size="small" />}
                          label={t("sds.ptw.no")}
                        />
                        <FormControlLabel
                          value="na"
                          control={<Radio size="small" />}
                          label={t("sds.ptw.na")}
                        />
                      </RadioGroup>
                    </FormControl>
                  </CardContent>
                </Card>
              );
            })}

            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
              <Button onClick={handleBack}>{t("sds.ptw.back_arrow")}</Button>
              <Button
                variant="contained"
                onClick={runAIAnalysis}
                disabled={!isStep1Valid()}
                sx={{ bgcolor: "#36D399", color: "#172E4E", "&:hover": { bgcolor: "#2db885" } }}
              >
                ✨ {t("sds.ptw.ai_analysis")}
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Step 2: AI Result */}
      {activeStep === 2 && (
        <Card>
          <CardContent>
            {loading ? (
              <Box sx={{ textAlign: "center", py: 6 }}>
                <CircularProgress size={60} sx={{ mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  {t("sds.ptw.ai_analyzing_short")}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {t("sds.ptw.ai_applying_short")}
                </Typography>
              </Box>
            ) : aiResult ? (
              <>
                <Alert severity="info" sx={{ mb: 3 }}>
                  {t("sds.ptw.ai_review_alert")}
                </Alert>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    {t("sds.ptw.ai_result_heading")}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 2 }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        RISK LEVEL
                      </Typography>
                      <Chip
                        label={aiResult.risk}
                        sx={{
                          bgcolor: getRiskColor(aiResult.risk),
                          color: "white",
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        {t("sds.ptw.permit_type")}
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {aiResult.type}
                      </Typography>
                      <Box sx={{ mt: 1 }}>
                        {aiResult.gasTest && (
                          <Chip
                            label={`🔴 ${t("sds.ptw.gas_test_required")}`}
                            size="small"
                            color="error"
                            sx={{ mr: 1 }}
                          />
                        )}
                        {aiResult.loto && (
                          <Chip
                            label={`⚡ ${t("sds.ptw.loto_required")}`}
                            size="small"
                            color="warning"
                          />
                        )}
                      </Box>
                    </Box>
                  </Box>

                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Card sx={{ bgcolor: "#FEF2F2", border: "1px solid #FCA5A5" }}>
                        <CardContent>
                          <Typography
                            variant="subtitle2"
                            color="error"
                            gutterBottom
                          >
                            ⚠ {t("sds.ptw.identified_hazards")}
                          </Typography>
                          {aiResult.hazards?.map((h, i) => (
                            <Typography key={i} variant="body2" sx={{ mb: 0.5 }}>
                              • {h}
                            </Typography>
                          ))}
                        </CardContent>
                      </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Card sx={{ bgcolor: "#F0FDF4", border: "1px solid #BBF7D0" }}>
                        <CardContent>
                          <Typography
                            variant="subtitle2"
                            color="success.dark"
                            gutterBottom
                          >
                            ✓ {t("sds.ptw.control_measures")}
                          </Typography>
                          {aiResult.controls?.map((c, i) => (
                            <Typography key={i} variant="body2" sx={{ mb: 0.5 }}>
                              ✓ {c}
                            </Typography>
                          ))}
                        </CardContent>
                      </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Card>
                        <CardContent>
                          <Typography variant="subtitle2" gutterBottom>
                            🦺 {t("sds.ptw.ppe_required")}
                          </Typography>
                          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                            {aiResult.ppe?.map((p, i) => (
                              <Chip key={i} label={p} size="small" />
                            ))}
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Card sx={{ bgcolor: "#EFF6FF", border: "1px solid #BFDBFE" }}>
                        <CardContent>
                          <Typography
                            variant="subtitle2"
                            color="primary"
                            gutterBottom
                          >
                            📋 {t("sds.ptw.iso_clauses")}
                          </Typography>
                          {aiResult.iso?.map((clause, i) => (
                            <Chip
                              key={i}
                              label={clause}
                              size="small"
                              sx={{ mr: 0.5, mb: 0.5 }}
                            />
                          ))}
                        </CardContent>
                      </Card>
                    </Grid>
                    {aiResult.extra && aiResult.extra.length > 0 && (
                      <Grid item xs={12}>
                        <Card sx={{ bgcolor: "#FFFBEB", border: "1px solid #FDE68A" }}>
                          <CardContent>
                            <Typography
                              variant="subtitle2"
                              color="warning.dark"
                              gutterBottom
                            >
                              ⚡ {t("sds.ptw.additional_permits")}
                            </Typography>
                            {aiResult.extra.map((e, i) => (
                              <Typography key={i} variant="body2">
                                ⚡ {e}
                              </Typography>
                            ))}
                          </CardContent>
                        </Card>
                      </Grid>
                    )}
                  </Grid>
                </Box>

                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Button onClick={handleBack}>{t("sds.ptw.back_arrow")}</Button>
                  <Button variant="contained" onClick={savePermit}>
                    💾 {t("sds.ptw.save_permit")}
                  </Button>
                </Box>
              </>
            ) : null}
          </CardContent>
        </Card>
      )}

      {/* Step 3: Done */}
      {activeStep === 3 && (
        <Card>
          <CardContent sx={{ textAlign: "center", py: 6 }}>
            <Typography sx={{ fontSize: 72, mb: 2 }}>✅</Typography>
            <Typography variant="h5" fontWeight={600} gutterBottom>
              {t("sds.ptw.permit_saved")}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {t("sds.ptw.permit_saved_description")}
            </Typography>
            <Chip
              label={savedPTWId || "PTW-2024-001"}
              sx={{
                fontSize: 16,
                fontWeight: 600,
                py: 2,
                px: 3,
                mb: 2,
              }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              {t("sds.ptw.status")}:{" "}
              <span style={{ color: "#D97706", fontWeight: 600 }}>{t("sds.ptw.status_pending")}</span>
            </Typography>
            <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
              <Button variant="outlined" onClick={resetForm}>
                + {t("sds.ptw.new_permit")}
              </Button>
              <Button
                variant="contained"
                onClick={() => navigate("/permit-to-work")}
              >
                {t("sds.ptw.view_all_permits")}
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default SmartPTW;
