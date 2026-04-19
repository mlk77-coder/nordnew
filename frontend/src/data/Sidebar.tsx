import {
  AccessTime,
  ApartmentRounded,
  AssessmentRounded,
  AssignmentRounded,
  ConstructionRounded,
  DownloadRounded,
  GroupRounded,
  HomeRounded,
  InsertDriveFileRounded,
  LogoutRounded,
  ReceiptLongRounded,
  RemoveRedEyeRounded,
  ReportProblemRounded,
  SaveRounded,
  SearchRounded,
  SchoolRounded,
  SettingsRounded,
  CloudQueueRounded,
} from "@mui/icons-material";
import { lazy } from "react";
import { LinkType } from "../types/Sidebar";
import { checklistsColumns } from "./Checklists/columns";
import { checklistsInputs } from "./Checklists/inputs";
import { equipmentControlColumns } from "./EquipmentControl/columns";
import { equipmentControlInputs } from "./EquipmentControl/inputs";
import { hazardColumns } from "./Hazard/columns";
import { hazardInputs } from "./Hazard/inputs";
import { incidentColumns } from "./Incidents/columns";
import { incidentsInputs } from "./Incidents/inputs";
import { JobSafetyAnalysisColumns } from "./JobSafetyAnalysis/columns";
import { JobSafetyAnalysisInputs } from "./JobSafetyAnalysis/inputs";
import { projectsActions } from "./Projects/actions";
import { projectsColumns } from "./Projects/columns";
import { projectsInputs } from "./Projects/inputs";
import { riskAssessmentColumns } from "./RiskAssessment/columns";
import { riskAssessmentInputs } from "./RiskAssessment/inputs";
import { SDSActions } from "./SDS/actions";
import { SDSColumns } from "./SDS/columns";
import { siteMonitoringColumns } from "./SiteMonitoring/columns";
import { siteMonitoringInputs } from "./SiteMonitoring/inputs";
import { toolboxMeetingColumns } from "./ToolboxMeeting/columns";
import { toolboxMeetingInputs } from "./ToolboxMeeting/inputs";
import { usersActions } from "./Users/actions";
import { usersInputs } from "./Users/inputs";
import QRCode from "qrcode";
import { FRONTEND_HOST } from "../API_URL";
import { minutesOfMeetingColumns } from "./MinutesOfMeeting/columns";
import { minutesOfMeetingInputs } from "./MinutesOfMeeting/inputs";
import { permitToWorkColumns } from "./PermitToWork/columns";
import { permitToWorkInputs } from "./PermitToWork/inputs";
// Commented out - not currently used but may be needed in future
// import { hazopColumns } from "./HAZOP/columns";
// import { hazopActions } from "./HAZOP/actions";

const Logout = lazy(() => import("../pages/Logout"));
const SmartPTW = lazy(() => import("../pages/SmartPTW"));
const SmartHAZOP = lazy(() => import("../pages/SmartHAZOP"));
const HAZOPList = lazy(() => import("../pages/HAZOPList"));
const HAZOPDetail = lazy(() => import("../pages/HAZOPDetail"));
const QRReader = lazy(() => import("../pages/QRReader"));
const SDSSearch = lazy(() => import("../pages/SDSSearch"));
const Subscription = lazy(() => import("../pages/Subscription"));
const SharePointSettings = lazy(() => import("../pages/SharePointSettings"));
const Training = lazy(() => import("../pages/Training"));
const EmployeePortal = lazy(() => import("../pages/EmployeePortal"));
const MyProfile = lazy(() => import("../pages/MyProfile"));

export const links: LinkType[] = [
  {
    text: "Home",
    href: "/",
    type: "home",
    icon: <HomeRounded />,
  },
  {
    text: "Deviations",
    desc: "This module covers both unsafe behaviors and unsafe conditions — including hazards — that deviate from expected safety standards. Employees can easily report any deviation they observe in the field, whether it’s a behavior, an equipment failure, or a hazardous situation.",
    features: [
      "Mobile-friendly and user-friendly reporting interface.",
      "Covers behavioral, procedural, and physical deviations (hazards).",
      "Attach images, notes, and categorize by severity.",
      "Instant notifications and workflow for corrective actions.",
      "Analytics dashboard to track trends and recurring issues.",
    ],
    href: "/deviations",
    type: "list",
    inputs: hazardInputs,
    columns: hazardColumns,
    addHref: "/deviations/report",
    viewLink: (id) => `/deviations/${id}`,
    editLink: (id) => `/deviations/report/${id}`,
    icon: <ReportProblemRounded />,
    links: [
      {
        type: "form",
        href: "/deviations/report",
        inputs: hazardInputs,
        listHref: "/deviations",
        hideOnSidebar: true,
      },
      {
        type: "view",
        href: "/deviations/:id",
        inputs: hazardInputs,
        listHref: "/deviations",
        hideOnSidebar: true,
      },
      {
        type: "edit",
        href: "/deviations/report/:id",
        inputs: hazardInputs,
        listHref: "/deviations",
        hideOnSidebar: true,
      },
    ],
  },
  {
    text: "Site Monitoring",
    desc: "Supports real-time inspections to ensure ongoing safety compliance. Supervisors can perform scheduled or random inspections and assign actions on the spot.",
    features: [
      "Custom inspection checklists.",
      "Real-time findings with photos ",
      "Assign corrective actions directly.",
      "Trend analysis and KPI dashboard.",
    ],
    href: "/site-monitoring",
    type: "list",
    inputs: siteMonitoringInputs,
    columns: siteMonitoringColumns,
    addHref: "/site-monitoring/report",
    viewLink: (id) => `/site-monitoring/${id}`,
    editLink: (id) => `/site-monitoring/report/${id}`,
    icon: <RemoveRedEyeRounded />,
    links: [
      {
        type: "form",
        href: "/site-monitoring/report",
        inputs: siteMonitoringInputs,
        listHref: "/site-monitoring",
        hideOnSidebar: true,
      },
      {
        type: "view",
        href: "/site-monitoring/:id",
        inputs: siteMonitoringInputs,
        listHref: "/site-monitoring",
        hideOnSidebar: true,
      },
      {
        type: "edit",
        href: "/site-monitoring/report/:id",
        inputs: siteMonitoringInputs,
        listHref: "/site-monitoring",
        hideOnSidebar: true,
      },
    ],
  },
  {
    text: "Cases Investigations",
    desc: "Enables structured reporting and investigation of any incident, including injuries, near-misses, and equipment damage. The system guides users step-by-step to ensure accurate documentation and effective root cause analysis.",
    features: [
      "Structured forms for incident types.",
      "Root cause analysis tools (e.g., 5 Whys, fishbone).",
      "Corrective and preventive action tracking.",
      "Automatic reporting with export options.",
    ],
    href: "/case-investigations",
    type: "list",
    inputs: incidentsInputs,
    columns: incidentColumns,
    addHref: "/case-investigations/report",
    viewLink: (id) => `/case-investigations/${id}`,
    editLink: (id) => `/case-investigations/report/${id}`,
    icon: <SearchRounded />,
    links: [
      {
        text: "Cases Investigations",
        type: "form",
        href: "/case-investigations/report",
        inputs: incidentsInputs,
        listHref: "/case-investigations",
        hideOnSidebar: true,
      },
      {
        type: "view",
        href: "/case-investigations/:id",
        inputs: incidentsInputs,
        listHref: "/case-investigations",
        hideOnSidebar: true,
      },
      {
        type: "edit",
        href: "/case-investigations/report/:id",
        inputs: incidentsInputs,
        listHref: "/case-investigations",
        hideOnSidebar: true,
      },
    ],
  },
  {
    text: "Safety Data Sheets (SDS)",
    href: "/sds",
    desc: "NordSafe EHS integrates with CloudSDS to provide instant access to the latest Safety Data Sheets. All SDS are automatically updated and available in multiple languages. Search, view, and share documents with ease across your organization. Stay compliant with global standards like OSHA, GHS, and REACH. Ensure a safer workplace with centralized chemical safety data.",
    features: [
      "Automatic SDS updates in real time",
      "Multi-language SDS support",
      "Smart search by name, CAS, or manufacturer",
      "QR code access for instant retrieval",
      "Compliance with OSHA, GHS, REACH & more",
    ],
    type: "list",
    endpoint: "sds",
    columns: SDSColumns,
    actions: SDSActions,
    icon: <InsertDriveFileRounded />,
    customTitleButton: {
      text: "Download Substance Catalog QR",
      onClick: async (activeProjectId) => {
        const qrCodeUrl = await QRCode.toDataURL(
          `${FRONTEND_HOST}/sds-catalog/${activeProjectId}`,
          {
            color: { dark: "#000000", light: "#ffffff" },
          },
        );
        const link = document.createElement("a");
        link.href = qrCodeUrl;
        link.download = "sds-catalog-qr-code.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      },
      icon: <DownloadRounded />,
    },
    customButton: {
      text: "Search for SDS",
      href: "/sds/search",
      icon: <SearchRounded />,
    },
    links: [
      {
        text: "Search SDS",
        href: "/sds/search",
        type: "custom",
        component: <SDSSearch />,
        permissions: ["admin", "super-admin"],
        hideOnSidebar: true,
        customButton: {
          text: "Saved SDS",
          href: "/sds",
          icon: <SaveRounded />,
        },
      },
    ],
  },
  {
    text: "Safety Tools",
    href: "/safety-tools",
    type: "links",
    icon: <ConstructionRounded />,
    to: "/safety-tools/toolbox-talk",
    links: [
      {
        text: "Toolbox talk",
        desc: "The Toolbox Meeting supports daily safety briefings that clarify the day’s tasks, highlight key hazards, and confirm team readiness before work begins. By capturing notes, actions, and attendance in seconds, it makes toolbox meetings faster and easier for supervisors and workers.",
        features: [
          "Captures key daily task details, discussion points, participating team members, and essential pre-work checks to provide the risk picture of the hazards and controls before starting.",
          "Assesses the day’s tasks for potential risk levels before work begins to guide focused attention.",
          "Assigns actions and ensures clear accountability.",
          "Enables all involved team members and supervisors to review and approve the meeting, ensuring shared understanding.",
        ],
        href: "/safety-tools/toolbox-talk",
        type: "list",
        hideOnSidebar: true,
        endpoint: "safety-tools?toolType=toolbox-talk",
        columns: toolboxMeetingColumns,
        inputs: toolboxMeetingInputs,
        addHref: "/safety-tools/toolbox-talk/add",
        viewLink: (id) => `/safety-tools/toolbox-talk/${id}`,
        editLink: (id) => `/safety-tools/toolbox-talk/edit/${id}`,
        showLinksFromRoute: "/safety-tools",
        links: [
          {
            showLinksFromRoute: "/safety-tools",
            text: "Toolbox talk",
            href: "/safety-tools/toolbox-talk/add",
            type: "form",
            endpoint: "safety-tools?toolType=toolbox-talk",
            inputs: toolboxMeetingInputs,
            listHref: "/safety-tools/toolbox-talk",
          },
          {
            type: "view",
            showLinksFromRoute: "/safety-tools",
            href: "/safety-tools/toolbox-talk/:id",
            inputs: toolboxMeetingInputs,
            listHref: "/safety-tools/toolbox-talk",
            hideOnSidebar: true,
            endpoint: "safety-tools",
          },
          {
            showLinksFromRoute: "/safety-tools",
            type: "edit",
            href: "/safety-tools/toolbox-talk/edit/:id",
            inputs: toolboxMeetingInputs,
            listHref: "/safety-tools/toolbox-talk",
            hideOnSidebar: true,
            endpoint: "safety-tools",
          },
        ],
      },
      {
        text: "Job safety analysis",
        href: "/safety-tools/job-safety-analysis",
        type: "list",
        endpoint: "job-safety-analysis",
        columns: JobSafetyAnalysisColumns,
        desc: "The Job Safety Analysis (JSA) Tool provides a structured process for identifying hazards, assessing risks, and defining control measures for non-routine tasks. It guides teams through a structured process to identify hazards, define controls, and reduce risks before work begins ensuring safer and more predictable execution across all projects.",
        features: [
          "Guides teams through each task step to identify hazards, understand root causes, and define effective controls that reduce the likelihood of incidents.",
          "Uses clear symbols to highlight critical risk activities and provide better awareness of the risk elements before starting work.",
          "Simple yes/no questions ensure the JSA process is fully completed and that all necessary risk controls are considered before work begins.",
          "Allows all involved team members, supervisors, and clients to review and approve the JSA.",
        ],
        addHref: "/safety-tools/job-safety-analysis/add",
        showLinksFromRoute: "/safety-tools",
        viewLink: (id) => `/safety-tools/job-safety-analysis/${id}`,
        links: [
          {
            text: "Job safety analysis",
            href: "/safety-tools/job-safety-analysis/add",
            type: "form",
            endpoint: "job-safety-analysis",
            inputs: JobSafetyAnalysisInputs,
            listHref: "/safety-tools/job-safety-analysis",
            showLinksFromRoute: "/safety-tools",
          },
          {
            type: "view",
            showLinksFromRoute: "/safety-tools",
            href: "/safety-tools/job-safety-analysis/:id",
            inputs: JobSafetyAnalysisInputs,
            listHref: "/safety-tools/job-safety-analysis",
            hideOnSidebar: true,
            endpoint: "job-safety-analysis",
          },
        ],
      },
      {
        text: "Pre-Task Checklists",
        desc: "Safety Checklists help teams systematically identify hazards, verify controls, and reinforce safe practices before work begins. They increase safety awareness, provide extra barriers to reduce risks, and strengthen a consistent safety culture across the organization.",
        features: [
          "Checklists span equipment, electrical, construction, chemical, and environmental topics.",
          "Guides teams to verify hazards, controls, and readiness before starting work.",
          "Approved checklists are uneditable and accessible to all involvers for clear shared visibility.",
          "Shows status and ensures proper approval by responsible personnel.",
        ],
        href: "/safety-tools/checklists",
        type: "list",
        hideOnSidebar: true,
        endpoint: "safety-tools?toolType=pre-task-checklist",
        columns: checklistsColumns,
        addHref: "/safety-tools/checklists/add",
        viewLink: (id) => `/safety-tools/checklists/${id}`,
        editLink: (id) => `/safety-tools/checklists/edit/${id}`,
        showLinksFromRoute: "/safety-tools",
        links: [
          {
            showLinksFromRoute: "/safety-tools",
            text: "Pre-Task Checklists",
            href: "/safety-tools/checklists/add",
            type: "form",
            endpoint: "safety-tools?toolType=pre-task-checklist",
            inputs: checklistsInputs,
            listHref: "/safety-tools/checklists",
          },
          {
            type: "view",
            showLinksFromRoute: "/safety-tools",
            href: "/safety-tools/checklists/:id",
            inputs: checklistsInputs,
            listHref: "/safety-tools/checklists",
            hideOnSidebar: true,
            endpoint: "safety-tools",
          },
          {
            showLinksFromRoute: "/safety-tools",
            type: "edit",
            href: "/safety-tools/checklists/edit/:id",
            inputs: checklistsInputs,
            listHref: "/safety-tools/checklists",
            hideOnSidebar: true,
            endpoint: "safety-tools",
          },
        ],
      },
      {
        text: "Equipment Control",
        desc: "Equipment Control provides a centralized, reliable system for planning, tracking, and documenting inspections across all equipment. It makes inspections more efficient, clarifies who is responsible, and secures proper documentation, helping reduce risks and keep operations compliant.",
        features: [
          "Merged inspection details for clarity and speed",
          "Continually control date tracking and reminders",
          "Responsible person assignment for accountability",
          "Equipment specific inspection workflows",
        ],
        href: "/safety-tools/equipment-control",
        type: "list",
        hideOnSidebar: true,
        endpoint: "safety-tools?toolType=equipment-control",
        columns: equipmentControlColumns,
        inputs: equipmentControlInputs,
        addHref: "/safety-tools/equipment-control/add",
        viewLink: (id) => `/safety-tools/equipment-control/${id}`,
        editLink: (id) => `/safety-tools/equipment-control/edit/${id}`,
        showLinksFromRoute: "/safety-tools",
        links: [
          {
            showLinksFromRoute: "/safety-tools",
            text: "Equipment Control",
            href: "/safety-tools/equipment-control/add",
            type: "form",
            endpoint: "safety-tools?toolType=equipment-control",
            inputs: equipmentControlInputs,
            listHref: "/safety-tools/equipment-control",
          },
          {
            type: "view",
            showLinksFromRoute: "/safety-tools",
            href: "/safety-tools/equipment-control/:id",
            inputs: equipmentControlInputs,
            listHref: "/safety-tools/equipment-control",
            hideOnSidebar: true,
            endpoint: "safety-tools",
          },
          {
            showLinksFromRoute: "/safety-tools",
            type: "edit",
            href: "/safety-tools/equipment-control/edit/:id",
            inputs: equipmentControlInputs,
            listHref: "/safety-tools/equipment-control",
            hideOnSidebar: true,
            endpoint: "safety-tools",
          },
        ],
      },
      {
        text: "HAZOP/HAZID",
        href: "/safety-tools/hazop",
        type: "custom",
        component: <HAZOPList />,
        hideOnSidebar: false,
        showLinksFromRoute: "/safety-tools",
        desc: "Smart HAZOP / HAZID — A fast, AI-powered module for simplified hazard identification and deviation analysis. It enables teams to perform efficient HAZOP and HAZID studies, generating clear risk insights without the complexity of traditional methods.",
        features: [
          "AI-assisted identification of hazards, deviations, and causes",
          "Simplified workflow for quick HAZOP / HAZID assessments",
          "Input process details, materials, and activities for accurate analysis",
          "Automatically maps consequences and existing safeguards",
          "Aligned with IEC 61882 & ISO 45001 best practices",
        ],
        addHref: "/safety-tools/hazop/wizard",
        viewLink: (id) => `/safety-tools/hazop/${id}`,
        links: [
          {
            showLinksFromRoute: "/safety-tools",
            text: "HAZOP/HAZID Wizard",
            href: "/safety-tools/hazop/wizard",
            type: "custom",
            component: <SmartHAZOP />,
            hideOnSidebar: true,
          },
          {
            showLinksFromRoute: "/safety-tools",
            text: "HAZOP/HAZID List",
            href: "/safety-tools/hazop",
            type: "custom",
            component: <HAZOPList />,
            hideOnSidebar: true,
          },
          {
            showLinksFromRoute: "/safety-tools",
            type: "custom",
            href: "/safety-tools/hazop/:id",
            component: <HAZOPDetail />,
            hideOnSidebar: true,
          },
        ],
      },
    ],
  },
  {
    text: "Risk Assessment",
    href: "/risk-assessment",
    type: "list",
    endpoint: "risk-assessment",
    columns: riskAssessmentColumns,
    icon: <AssessmentRounded />,
    desc: "NordSafe EHS Risk Assessment helps identify, evaluate, and control workplace risks. Easily document hazards and assign corrective actions. Prioritize risks using clear scoring and ranking methods.Ensure compliance with industry standards and regulations.Make better decisions with data - driven risk insights.",
    features: [
      "Hazard identification and documentation",
      "Risk scoring and prioritization",
      "Customizable assessment templates",
      "Assign actions and track completion",
      "Reporting and trend analysis",
    ],
    addHref: "/risk-assessment/add",
    editLink: (id) => `/risk-assessment/edit/${id}`,
    viewLink: (id) => `/risk-assessment/${id}`,
    links: [
      {
        text: "Risk Assessment",
        href: "/risk-assessment/add",
        type: "form",
        endpoint: "risk-assessment",
        inputs: riskAssessmentInputs,
        listHref: "/risk-assessment",
      },
      {
        type: "view",
        href: "/risk-assessment/:id",
        inputs: riskAssessmentInputs,
        listHref: "/risk-assessment",
        hideOnSidebar: true,
        endpoint: "risk-assessment",
      },
      {
        type: "edit",
        href: "/risk-assessment/edit/:id",
        inputs: riskAssessmentInputs,
        listHref: "/risk-assessment",
        hideOnSidebar: true,
        endpoint: "risk-assessment",
      },
    ],
  },
  {
    text: "Minutes of Meeting",
    href: "/minutes-of-meeting",
    type: "list",
    endpoint: "minutes-of-meeting",
    columns: minutesOfMeetingColumns,
    icon: <GroupRounded />,
    desc: "The Minutes of Meeting Module is used to document structured records of meetings. It captures essential details such as project name, agenda, attendance, and updates, while linking discussions to specific cases and responsibilities. This ensures traceability, accountability, and follow-up.",
    features: [
      "Structured Meeting Details",
      "Attendance Tracking",
      "Agenda & Background",
      "Attachments",
    ],
    addHref: "/minutes-of-meeting/add",
    editLink: (id) => `/minutes-of-meeting/edit/${id}`,
    viewLink: (id) => `/minutes-of-meeting/${id}`,
    links: [
      {
        text: "Minutes of Meeting",
        href: "/minutes-of-meeting/add",
        type: "form",
        endpoint: "minutes-of-meeting",
        inputs: minutesOfMeetingInputs,
        listHref: "/minutes-of-meeting",
      },
      {
        type: "view",
        href: "/minutes-of-meeting/:id",
        inputs: minutesOfMeetingInputs,
        listHref: "/minutes-of-meeting",
        hideOnSidebar: true,
        endpoint: "minutes-of-meeting",
      },
      {
        type: "edit",
        href: "/minutes-of-meeting/edit/:id",
        inputs: minutesOfMeetingInputs,
        listHref: "/minutes-of-meeting",
        hideOnSidebar: true,
        endpoint: "minutes-of-meeting",
      },
    ],
  },
  {
    text: "Permit to Work",
    href: "/permit-to-work",
    type: "list",
    endpoint: "permit-to-work",
    columns: permitToWorkColumns,
    icon: <AssignmentRounded />,
    desc: "Smart Permit to Work system with AI-powered analysis. Upload images of work sites and get instant risk assessments and recommendations. Streamline permit approval workflows and ensure compliance with safety standards.",
    features: [
      "AI-powered image analysis for risk detection",
      "Automated hazard identification",
      "Smart recommendations for safety controls",
      "Digital approval workflow",
      "Real-time permit status tracking",
    ],
    addHref: "/permit-to-work/smart",
    editLink: (id) => `/permit-to-work/edit/${id}`,
    viewLink: (id) => `/permit-to-work/${id}`,
    links: [
      {
        text: "Permit to Work",
        href: "/permit-to-work/smart",
        type: "custom",
        component: <SmartPTW />,
        hideOnSidebar: true,
      },
      {
        text: "Permit to Work",
        href: "/permit-to-work/add",
        type: "form",
        endpoint: "permit-to-work",
        inputs: permitToWorkInputs,
        listHref: "/permit-to-work",
        hideOnSidebar: true,
      },
      {
        type: "view",
        href: "/permit-to-work/:id",
        inputs: permitToWorkInputs,
        listHref: "/permit-to-work",
        hideOnSidebar: true,
        endpoint: "permit-to-work",
      },
      {
        type: "edit",
        href: "/permit-to-work/edit/:id",
        inputs: permitToWorkInputs,
        listHref: "/permit-to-work",
        hideOnSidebar: true,
        endpoint: "permit-to-work",
      },
    ],
  },
  {
    text: "Company settings",
    href: "/company-settings",
    type: "links",
    hideOnSidebar: true,
    icon: <SettingsRounded />,
    permissions: ["admin", "super-admin"],
    to: "/company-settings/projects",
    links: [
      {
        showLinksFromRoute: "/company-settings",
        text: "Projects",
        href: "/company-settings/projects",
        type: "list",
        endpoint: "projects",
        columns: projectsColumns,
        actions: projectsActions,
        inputs: projectsInputs,
        addHref: "/company-settings/projects/add",
        dataGridCustomProps: {
          rowHeight: 70,
        },
        icon: <ApartmentRounded />,
        links: [
          {
            showLinksFromRoute: "/company-settings",
            text: "Projects",
            href: "/company-settings/projects/add",
            type: "form",
            endpoint: "projects",
            inputs: projectsInputs,
            listHref: "/company-settings/projects",
            hideOnSidebar: true,
          },
        ],
      },
      {
        permissions: ["super-admin", "admin"],
        text: "Users",
        href: "/company-settings/users",
        type: "list",
        endpoint: "users",
        actions: usersActions,
        inputs: usersInputs,
        addHref: "/company-settings/users/add",
        icon: <GroupRounded />,
        showLinksFromRoute: "/company-settings",
        links: [
          {
            showLinksFromRoute: "/company-settings",
            permissions: ["super-admin", "admin"],
            text: "Users",
            href: "/company-settings/users/add",
            type: "form",
            endpoint: "users",
            inputs: usersInputs,
            listHref: "/company-settings/users",
            hideOnSidebar: true,
          },
        ],
      },
      {
        showLinksFromRoute: "/company-settings",
        text: "Subscription",
        href: "/company-settings/subscription",
        type: "custom",
        icon: <ReceiptLongRounded />,
        component: <Subscription />,
        permissions: ["super-admin"],
      },
      {
        showLinksFromRoute: "/company-settings",
        text: "SharePoint",
        href: "/company-settings/sharepoint",
        type: "custom",
        icon: <CloudQueueRounded />,
        component: <SharePointSettings />,
        permissions: ["admin", "super-admin"],
      },
      // {
      //   showLinksFromRoute: "/company-settings",
      //   text: "Visitors",
      //   href: "/company-settings/visitors",
      //   type: "custom",
      //   icon: <ReceiptLongRounded />,
      //   component: <Subscription />,
      //   permissions: ["admin", "super-admin"],
      // },
    ],
  },
  {
    text: "Employee Portal",
    href: "/employee-portal",
    type: "custom",
    component: <EmployeePortal />,
    hideOnSidebar: true,
    icon: <AccessTime />,
    permissions: ["user", "visitor", "admin", "super-admin"],
    desc: "Attendance, leave requests, and HR tools in one place. Employees track check-in/out and request leave; HR and admins review company-wide attendance, approve leave, and manage employee profiles.",
    showOnBottomList: true,
    features: [
      "Digital check-in/check-out system",
      "Leave requests with approval workflow",
      "Company-wide attendance visibility for HR",
      "QR code scanning for fast site access",
      "Employee profiles and role management",
    ],
  },
  {
    text: "My Profile",
    href: "/my-profile",
    type: "custom",
    component: <MyProfile />,
    hideOnSidebar: true,
    permissions: ["user", "visitor", "hr", "admin", "super-admin"],
  },
  {
    text: "QR Reader",
    href: "/qr-reader",
    type: "custom",
    component: <QRReader />,
    hideOnSidebar: true,
    hasNoLayout: true,
  },
  {
    text: "Training Portal",
    href: "/training",
    type: "custom",
    component: <Training />,
    icon: <SchoolRounded />,
  },
  {
    text: "Logout",
    href: "/logout",
    type: "custom",
    component: <Logout />,
    icon: <LogoutRounded />,
    hideOnSidebar: true,
    showOnBottomList: true,
  },
];
