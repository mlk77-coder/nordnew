import { Input } from "../../types/Sidebar";

export const permitToWorkInputs: Input[] = [
  {
    steps: [
      {
        title: "Permit Details",
        inputs: [
          {
            name: "workType",
            label: "Work Type",
            type: "select",
            size: "full",
            options: [
              { label: "Hot Work", value: "hot-work" },
              { label: "Electrical Work", value: "electrical" },
              { label: "Working Near High Voltage Equipment", value: "high-voltage" },
              { label: "Work at Height", value: "height" },
              { label: "Working in Confined Spaces", value: "confined" },
              { label: "Lifting Operations", value: "lifting" },
              { label: "Construction Near Public Areas", value: "public-area" },
              { label: "Rock Blasting", value: "blasting" },
              { label: "Excavation on Construction Site", value: "excavation" },
              { label: "Concrete Work on Construction Site", value: "concrete" },
              { label: "Dust Handling", value: "dust-handling" },
              { label: "Handling Hazardous Chemicals", value: "hazardous-chemicals" },
            ],
          },
          {
            name: "workDescription",
            label: "Work Description",
            type: "textarea",
            size: "full",
            aiAssistant: { moduleType: "permit-to-work" },
          },
          {
            name: "location",
            label: "Location",
            type: "text",
            size: "half",
          },
          {
            name: "startDate",
            label: "Start Date",
            type: "date",
            size: "half",
          },
          {
            name: "endDate",
            label: "End Date",
            type: "date",
            size: "half",
          },
          {
            name: "responsiblePerson",
            label: "Responsible Person",
            type: "user-select",
            size: "half",
          },
          {
            name: "workerCount",
            label: "Number of Workers",
            type: "number",
            size: "half",
          },
          {
            name: "precautions",
            label: "Precautions",
            type: "textarea",
            size: "full",
            optional: true,
          },
          {
            name: "ppe_requirements",
            label: "PPE requirements",
            type: "textarea",
            size: "full",
            optional: true,
          },
          {
            name: "emergency_procedure",
            label: "Emergency procedure",
            type: "textarea",
            size: "full",
            optional: true,
          },
        ],
      },
    ],
  },
];
