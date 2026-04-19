import { Input } from "../../types/Sidebar";

export const siteMonitoringInputs: Input[] = [
  {
    title: "siteMonitoring.visit_date",
    inputs: [
      {
        label: "siteMonitoring.date_of_visit",
        size: "half",
        name: "date_of_visit",
        type: "date",
      },
      {
        label: "siteMonitoring.time_of_visit",
        size: "half",
        name: "time_of_visit",
        type: "time",
      },
    ],
  },
  {
    title: "siteMonitoring.purpose_of_visit",
    inputs: [
      {
        label: "siteMonitoring.purpose",
        size: "full",
        name: "purpose_of_visit",
        type: "textarea",
        info: "siteMonitoring.purpose_info",
      },
    ],
  },
  {
    title: "siteMonitoring.site_overview",
    inputs: [
      {
        label: "siteMonitoring.current_phase_of_construction",
        size: "full",
        name: "current_phase_of_construction",
      },
      {
        label: "siteMonitoring.number_of_workers_on_site",
        size: "full",
        name: "number_of_workers_on_site",
        info: "siteMonitoring.approximate_count",
      },
      {
        label: "siteMonitoring.key_ongoing_activities",
        size: "full",
        name: "key_ongoing_activities",
        type: "textarea",
        aiAssistant: { moduleType: "site-monitoring" },
      },
    ],
  },
  {
    title: "siteMonitoring.observations",
    inputs: [
      {
        subTitle: "siteMonitoring.safety_compliance",
        inputs: [
          {
            label: "siteMonitoring.ppe_usage",
            size: "full",
            name: "ppe_usage",
            type: "radio",
            options: [
              {
                value: "yes",
                label: "siteMonitoring.yes",
              },
              {
                value: "no",
                label: "siteMonitoring.no",
              },
            ],
            onValue: {
              no: [
                {
                  label: "siteMonitoring.provide_observations",
                  size: "full",
                  name: "ppe_usage_observations",
                  type: "textarea",
                },
              ],
            },
          },
          {
            label: "siteMonitoring.safety_signage",
            size: "full",
            name: "safety_signage",
            type: "radio",
            options: [
              {
                value: "adequate",
                label: "siteMonitoring.adequate",
              },
              {
                value: "inadequate",
                label: "siteMonitoring.inadequate",
              },
            ],
          },
          {
            label: "siteMonitoring.emergency_preparedness",
            size: "full",
            name: "emergency_preparedness",
            type: "radio",
            options: [
              {
                value: "yes",
                label: "siteMonitoring.yes",
              },
              {
                value: "no",
                label: "siteMonitoring.no",
              },
            ],
          },
          {
            label: "siteMonitoring.housekeeping",
            size: "full",
            name: "housekeeping",
            type: "radio",
            options: [
              {
                value: "good",
                label: "siteMonitoring.good",
              },
              {
                value: "fair",
                label: "siteMonitoring.fair",
              },
              {
                value: "poor",
                label: "siteMonitoring.poor",
              },
            ],
          },
        ],
      },
      {
        subTitle: "siteMonitoring.equipment_machinery",
        inputs: [
          {
            label: "siteMonitoring.materials_storage",
            size: "full",
            name: "materials_storage",
            type: "radio",
            options: [
              {
                value: "proper",
                label: "siteMonitoring.proper",
              },
              {
                value: "improper",
                label: "siteMonitoring.improper",
              },
            ],
          },
          {
            label: "siteMonitoring.condition_of_machinery",
            size: "full",
            name: "condition_of_machinery",
            type: "radio",
            options: [
              {
                value: "good",
                label: "siteMonitoring.good",
              },
              {
                value: "fair",
                label: "siteMonitoring.fair",
              },
              {
                value: "poor",
                label: "siteMonitoring.poor",
              },
            ],
          },
          {
            label: "siteMonitoring.proper_usage_by_operators",
            size: "full",
            name: "proper_usage_by_operators",
            type: "radio",
            options: [
              {
                value: "yes",
                label: "siteMonitoring.yes",
              },
              {
                value: "no",
                label: "siteMonitoring.no",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "siteMonitoring.recommendations_action_plan",
    inputs: [
      {
        label: "Observed risk level",
        size: "half",
        name: "monitoring_risk_level",
        type: "select",
        optional: true,
        options: [
          { label: "Low", value: "Low" },
          { label: "Medium", value: "Medium" },
          { label: "High", value: "High" },
        ],
      },
      {
        label: "Priority",
        size: "half",
        name: "monitoring_priority",
        type: "select",
        optional: true,
        options: [
          { label: "Low", value: "Low" },
          { label: "Medium", value: "Medium" },
          { label: "High", value: "High" },
          { label: "Urgent", value: "Urgent" },
        ],
      },
      {
        label: "siteMonitoring.recommendations_action_plan",
        size: "full",
        name: "recommendations_and_action_plan",
        type: "textarea",
        info: "siteMonitoring.recommendations_info",
      },
    ],
  },
  {
    title: "siteMonitoring.photos_attachments",
    inputs: [
      {
        label: "siteMonitoring.photos_documents",
        size: "full",
        name: "photos_and_attachments",
        type: "file",
        multiple: true,
        optional: true,
        info: "siteMonitoring.attach_info",
      },
    ],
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
