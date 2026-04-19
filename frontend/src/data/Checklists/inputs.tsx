import { Input } from "../../types/Sidebar";
import {
  createPendingDoneInput,
  createYesNoNaInput,
} from "../../utils/functions";

export const checklistsInputs: Input[] = [
  {
    title: "General Information",
    inputs: [
      {
        label: "Participants / Team members",
        name: "participants",
        type: "textarea",
        size: "full",
      },
      {
        label: "Type of checklist",
        size: "full",
        name: "type",
        type: "select",
        options: [
          {
            label: "Chemical, Environmental & Occupational Health",
            value: "chemical_environmental",
          },
          {
            label: "Construction & Site Operations",
            value: "construction",
          },
          {
            label: "Equipment, Electrical & Physical Safety",
            value: "enviEquipment_electrical",
          },
        ],
        onValue: {
          chemical_environmental: [
            {
              label: "Checklist Subtype",
              size: "full",
              name: "subtype",
              type: "select",
              options: [
                {
                  label: "Handling Hazardous Chemicals Safety Checklist",
                  value: "hazardous_chemicals",
                },
                {
                  label: "Dust Handling Safety Checklist",
                  value: "dust_handling",
                },
                {
                  label: "Working In Bad Weather Safety Checklist",
                  value: "bad_weather",
                },
                {
                  label: "Ventilation Systems Inspection Checklist",
                  value: "ventilation",
                },
              ],
              onValue: {
                hazardous_chemicals: [
                  {
                    title: "Pre-Work Safety Verification",
                    inputs: [
                      ...createYesNoNaInput(
                        "Safety Data Sheets (SDS) are available and reviewed for all chemicals",
                      ),
                      ...createYesNoNaInput(
                        "Necessary permits and approvals obtained.",
                      ),
                      ...createYesNoNaInput(
                        "Emergency contact details and procedures available.",
                      ),
                      ...createYesNoNaInput(
                        "Workers trained in handling hazardous chemicals and spill response.",
                      ),
                      ...createYesNoNaInput(
                        "Toolbox talk conducted on chemical-specific hazards",
                      ),
                      ...createYesNoNaInput(
                        "Emergency response roles and responsibilities assigned.",
                      ),
                      ...createYesNoNaInput(
                        "Personal Protective Equipment (PPE) available and suitable (e.g., gloves, goggles, respirators).",
                      ),
                      ...createYesNoNaInput(
                        "Spill kits and neutralizing agents are accessible",
                      ),
                      ...createYesNoNaInput(
                        "Ventilation and extraction systems operational",
                      ),
                      ...createYesNoNaInput(
                        "Work area is well-ventilated and free from ignition sources",
                      ),
                      ...createYesNoNaInput(
                        "Clear segregation of incompatible materials",
                      ),
                      ...createYesNoNaInput(
                        "Emergency exits and eyewash stations clearly marked",
                      ),
                      ...createYesNoNaInput(
                        "Hazard classification of chemicals found (flammable, toxic, corrosive).",
                      ),
                      ...createYesNoNaInput(
                        "Proper labeling and storage of containers",
                      ),
                      ...createYesNoNaInput(
                        "Decanting and mixing procedures reviewed for safety.",
                      ),
                      ...createYesNoNaInput(
                        "Exposure risks (inhalation, skin contact) assessed",
                      ),
                      ...createYesNoNaInput(
                        "Environmental risks of spills or leaks evaluated",
                      ),
                      ...createYesNoNaInput(
                        "Supervisor present during chemical handling tasks.",
                      ),
                      ...createYesNoNaInput(
                        "Chemical containers checked for leaks or damage.",
                      ),
                      ...createYesNoNaInput(
                        "Safe transfer and handling procedures followed.",
                      ),
                      ...createYesNoNaInput(
                        "Spill containment measures are in place.",
                      ),
                      ...createYesNoNaInput(
                        "PPE worn by all personnel involved.",
                      ),
                      ...createYesNoNaInput(
                        "All equipment cleaned and stored properly.",
                      ),
                      ...createYesNoNaInput(
                        "Chemical waste disposed of according to regulations.",
                      ),
                      ...createYesNoNaInput(
                        "Chemical waste disposed of according to regulations.",
                      ),
                      ...createYesNoNaInput(
                        "Chemical waste disposed of according to regulations.",
                      ),
                      ...createYesNoNaInput(
                        "Chemical waste disposed of according to regulations.",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Chemical exposure (skin contact) <br />
                          Probability: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Use proper PPE (gloves, goggles,
                          aprons), ensure hygiene, emergency washing stations
                          available
                        </>,
                        "Chemical exposure",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Chemical inhalation <br />
                          Probability: Low <br />
                          Consequence: Medium <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Use respirators, ensure proper
                          ventilation/extraction, limit exposure time
                        </>,
                        "Chemical inhalation",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Chemical spills and leaks <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures:Spill kits ready, containment
                          measures, proper training, emergency procedures
                        </>,
                        "Chemical spills and leaks",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Fire or explosion due to flammable
                          chemicals <br />
                          Probability: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Remove ignition sources, proper
                          storage and labeling, follow handling protocols
                        </>,
                        "Fire or explosion due to flammable chemicals",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Mixing incompatible chemicals <br />
                          Probability: Low <br />
                          Consequence: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Find hazards, separate storage,
                          review procedures before mixing
                        </>,
                        "Mixing incompatible chemicals",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Environmental contamination <br />
                          Probability: Low <br />
                          Consequence: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Proper waste disposal, spill
                          containment, immediate reporting of leaks
                        </>,
                        "Eye contact with concrete",
                      ),

                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment malfunction <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures:Regular equipment inspections,
                          proper maintenance, report any defects
                        </>,
                        "Equipment malfunction",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Slips, trips, falls <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures:Keep area clean, remove obstacles,
                          ensure proper footwear
                        </>,
                        "Slips, trips, falls",
                      ),
                    ],
                  },
                ],
                dust_handling: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Ventilation equipment and dust collectors are installed and functioning correctly",
                      ),
                      ...createYesNoNaInput(
                        "The air quality in the work area has been evaluated for levels of particles",
                      ),
                      ...createYesNoNaInput(
                        "The work area is delimited to reduce dust spread to nearby areas",
                      ),
                      ...createYesNoNaInput(
                        "Respiratory protection (e.g., P3 filter) is distributed and in use",
                      ),
                      ...createYesNoNaInput(
                        "Safety glasses or face shield to protect eyes from dust",
                      ),
                      ...createYesNoNaInput(
                        "Gloves and covering clothing to reduce skin exposure",
                      ),
                      ...createYesNoNaInput(
                        "Workers have been trained in the risks of dust exposure",
                      ),
                    ],
                  },
                  {
                    title: "During Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Minimize dust-generating activities where possible (use of wet methods)",
                      ),
                      ...createYesNoNaInput(
                        "Ensure continuous ventilation in the work area",
                      ),
                      ...createYesNoNaInput(
                        "Restrict access to dusty areas for non-essential personnel",
                      ),
                      ...createYesNoNaInput(
                        "Regular monitoring of dust levels to ensure compliance with limits",
                      ),
                      ...createYesNoNaInput(
                        "Remove all dust using suitable equipment, such as industrial vacuum cleaners",
                      ),
                      ...createYesNoNaInput(
                        "Thoroughly clean the work area and confirm it is safe",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Exposure to fine dust <br />
                          Probability: High <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Use certified respiratory protection
                          (P3 filter), ensure adequate ventilation
                        </>,
                        "exposure_to_fine_dust",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Reduced visibility <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Implement dust containment, use wet
                          methods, and maintain proper lighting
                        </>,
                        "reduced_visibility",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Explosion hazard from dust cloud <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Control Measures: Regular cleaning, keep dust
                          collectors, avoid ignition sources
                        </>,
                        "explosion_hazard",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Health risks from prolonged exposure{" "}
                          <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Control Measures: Limit exposure time, rotate tasks,
                          wear PPE
                        </>,
                        "prolonged_exposure",
                      ),
                    ],
                  },
                ],
                bad_weather: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Weather forecast checked and updated for the entire working day.",
                      ),
                      ...createYesNoNaInput(
                        "Identified specific risks related to rain and wind (e.g., risk of flooding, falling materials).",
                      ),
                      ...createYesNoNaInput(
                        "The area has been inspected and secured against the risk of flooding.",
                      ),
                      ...createYesNoNaInput(
                        "Tools and machinery are secured and protected against water damage.",
                      ),
                      ...createYesNoNaInput(
                        "Temporary structures such as scaffolding and cranes are rated for wind resistance.",
                      ),
                      ...createYesNoNaInput(
                        "Rainproof and windproof work clothing is available to all workers.",
                      ),
                      ...createYesNoNaInput(
                        "Non-slip boots and gloves to improve grip in wet conditions.",
                      ),
                      ...createYesNoNaInput(
                        "Helmets with extra fasteners to prevent them from blowing off.",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Slippery surfaces <br />
                          Probability: High <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Use non-slip boots, anti-slip mats,
                          and grit on walkways
                        </>,
                        "slippery_surfaces",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Falling objects <br />
                          Probability: Medium <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Control Measures: Secure loose materials, tools, and
                          equipment
                        </>,
                        "falling_objects",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Reduced visibility <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Control Measures: Use reflective vests, weatherproof
                          lighting, and signalers
                        </>,
                        "reduced_visibility",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Electrical hazards <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Control Measures: Protect electrical tools and cables
                          from water ingress
                        </>,
                        "electrical_hazards",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Wind damage to structures <br />
                          Probability: Low <br />
                          Consequence: Serious <br />
                          Risk Level: Low <br />
                          Control Measures: Inspect and ensure
                          scaffolding/cranes are wind-rated
                        </>,
                        "wind_damage",
                      ),
                    ],
                  },
                ],
                ventilation: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Ventilation equipment is inspected for damage or defects before work starts",
                      ),
                      ...createYesNoNaInput(
                        "The work area is secure and clear to avoid obstacles",
                      ),
                      ...createYesNoNaInput(
                        "Ladders, scaffolding, or other lifting equipment are inspected and in good condition",
                      ),
                      ...createYesNoNaInput(
                        "Helmets, safety glasses, and gloves are available and in use",
                      ),
                      ...createYesNoNaInput(
                        "Respiratory protection to protect against dust, mold, or chemicals",
                      ),
                      ...createYesNoNaInput(
                        "Non-slip shoes for working at heights or on slippery surfaces",
                      ),
                      ...createYesNoNaInput(
                        "Workers are trained in the use of equipment and the hazards of ventilation systems",
                      ),
                      ...createYesNoNaInput(
                        "Communication systems evaluated for use in confined spaces",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Ensure adequate ventilation in the work area during maintenance",
                      ),
                      ...createYesNoNaInput(
                        "Avoid working in confined spaces without proper permission and supervision",
                      ),
                      ...createYesNoNaInput(
                        "Follow specific safety procedures for handling chemicals or dust",
                      ),
                      ...createYesNoNaInput(
                        "Continuous monitoring of air quality in the work area",
                      ),
                      ...createYesNoNaInput(
                        "Regular communication with the team through radio systems or other means",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Exposure to dust/mold <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Use certified respiratory protection
                          (P3 filter), ensure proper ventilation
                        </>,
                        "exposure_to_dust_mold",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Fall from heights <br />
                          Probability: Medium <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Control Measures: Inspect and secure
                          ladders/scaffolding, use full fall protection
                        </>,
                        "fall_from_heights",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Working in confined spaces <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Control Measures: Obtain work permit, continuous
                          monitoring, have trained standby personnel
                        </>,
                        "confined_spaces",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Contact with hazardous chemicals <br />
                          Probability: Low <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Control Measures: Use chemical-resistant PPE, review
                          SDS information before handling
                        </>,
                        "hazardous_chemicals_contact",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Electrical hazards <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Control Measures: Isolate and lockout power supply
                          before work, verify absence of voltage
                        </>,
                        "electrical_hazards_ventilation",
                      ),
                    ],
                  },
                ],
              },
            },
          ],
          construction: [
            {
              label: "Checklist Subtype",
              size: "full",
              name: "subtype",
              type: "select",
              options: [
                {
                  label: "Concrete Work On Construction Site Safety Checklist",
                  value: "concrete_work",
                },
                {
                  label:
                    "Construction Near Pedestrians Urban Environments Safety Checklist",
                  value: "urban_pedestrians",
                },
                {
                  label: "Excavation On Construction Site Safety Checklist",
                  value: "excavation",
                },
                {
                  label: "Rock Blasting In Construction Safety Checklist",
                  value: "rock_blasting",
                },
                {
                  label:
                    "Construction And Maintenance Work Near Schools Or Hospitals Safety Checklist",
                  value: "sensitive_areas",
                },
                {
                  label:
                    "Construction And Maintenance Work At The Sea Safety Checklist",
                  value: "marine_construction",
                },
                {
                  label:
                    "Construction Near Pedestrians With A Focus On Infrastructure Safety Checklist",
                  value: "infrastructure_pedestrians",
                },
                {
                  label: "Lifting Operation Safety Checklist",
                  value: "lifting_operations",
                },
                {
                  label: "Work At Height Safety Checklist",
                  value: "work_at_height",
                },
              ],
              onValue: {
                concrete_work: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Verify that all equipment has been inspected and approved for use",
                      ),
                      ...createYesNoNaInput(
                        "Ensure that the work area is cleared and prepared for concrete work",
                      ),
                      ...createYesNoNaInput(
                        "Ensure that formwork is correctly installed and stabilized",
                      ),
                      ...createYesNoNaInput(
                        "Confirm availability of emergency equipment, including eyewash and first aid kit",
                      ),
                      ...createYesNoNaInput("Use of helmet and safety shoes"),
                      ...createYesNoNaInput(
                        "Use of gloves that protect against the alkaline properties of concrete",
                      ),
                      ...createYesNoNaInput(
                        "Safety glasses or face shield to protect eyes from splashes",
                      ),
                      ...createYesNoNaInput(
                        "Approved respiratory protection when working with cement dust",
                      ),
                      ...createYesNoNaInput(
                        "All workers have undergone training in safe concrete handling",
                      ),
                      ...createYesNoNaInput(
                        "Clear roles and responsibilities are defined for each worker",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Use proper technique when lifting heavy bags of concrete or other equipment",
                      ),
                      ...createYesNoNaInput(
                        "Avoid working in the same position for long periods of time – take regular breaks",
                      ),
                      ...createYesNoNaInput(
                        "Keep the work area clean and free of obstacles to reduce the risk of falls",
                      ),
                      ...createYesNoNaInput(
                        "Avoid direct skin contact with fresh concrete",
                      ),
                      ...createYesNoNaInput(
                        "Immediately rinse concrete from skin or eyes in case of accidental contact",
                      ),
                      ...createYesNoNaInput(
                        "Wear chemical-resistant gloves when cleaning equipment",
                      ),
                      ...createYesNoNaInput(
                        "Use of vibration-damping gloves when handling concrete vibrators",
                      ),
                      ...createYesNoNaInput(
                        "Keep away from moving machine parts during operation",
                      ),
                      ...createYesNoNaInput(
                        "Regularly check that all equipment is working properly",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Skin contact with concrete <br />
                          Probability: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Use chemical-resistant gloves,
                          rinse immediately if contact occurs
                        </>,
                        "skin_contact_concrete",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Falls in the workplace <br />
                          Probability: Low <br />
                          Consequence: Medium <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Maintain clean work area, use
                          safety shoes, remove obstacles
                        </>,
                        "falls_workplace",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Stress injuries / ergonomic strain <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Proper lifting techniques, take
                          regular breaks, rotate tasks
                        </>,
                        "ergonomic_strain",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Exposure to cement dust <br />
                          Probability: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Use approved respiratory
                          protection, minimize dust generation
                        </>,
                        "cement_dust_exposure",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment-related injuries <br />
                          Probability: Low <br />
                          Consequence: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Inspect equipment regularly,
                          train workers, maintain safe distance
                        </>,
                        "equipment_injuries",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Eye contact with concrete <br />
                          Probability: Low <br />
                          Consequence: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Wear safety glasses or face
                          shield, immediate rinsing if contact occurs
                        </>,
                        "eye_contact_concrete",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Chemical exposure during cleaning <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Wear chemical-resistant gloves,
                          follow safe cleaning procedures
                        </>,
                        "chemical_exposure_cleaning",
                      ),
                    ],
                  },
                ],
                urban_pedestrians: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "All necessary permits and approvals obtained",
                      ),
                      ...createYesNoNaInput(
                        "Emergency numbers and emergency procedures available at the workplace",
                      ),
                      ...createYesNoNaInput(
                        "All workers are trained in safety routines for urban work",
                      ),
                      ...createYesNoNaInput(
                        "Toolbox talk conducted to assign roles and responsibilities",
                      ),
                      ...createYesNoNaInput(
                        "Workers have complete PPE: helmet, reflective vest, gloves, safety glasses, boots",
                      ),
                      ...createYesNoNaInput(
                        "All equipment inspected for safety and compliance",
                      ),
                      ...createYesNoNaInput(
                        "Barriers, fences, and signs set up to separate pedestrians from work area",
                      ),
                      ...createYesNoNaInput(
                        "Lighting is in place for working in dark conditions",
                      ),
                    ],
                  },
                  {
                    title: "Site-Specific Risk Assessment",
                    inputs: [
                      ...createYesNoNaInput(
                        "Pedestrian crossings and construction areas are clearly marked",
                      ),
                      ...createYesNoNaInput(
                        "Traffic control measures implemented for vehicles and pedestrians",
                      ),
                      ...createYesNoNaInput(
                        "Availability for emergency services is maintained",
                      ),
                      ...createYesNoNaInput(
                        "Noise and dust levels are monitored and minimized",
                      ),
                      ...createYesNoNaInput(
                        "Weather conditions are assessed and considered",
                      ),
                      ...createYesNoNaInput(
                        "Impact on nearby businesses or homes is assessed",
                      ),
                      ...createYesNoNaInput(
                        "Machines and pedestrians kept at safe distance",
                      ),
                      ...createYesNoNaInput(
                        "Risk of falling objects reduced by netting or overhead protection",
                      ),
                      ...createYesNoNaInput(
                        "Procedures for working near underground installations are in place",
                      ),
                    ],
                  },
                  {
                    title: "Execution of Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Responsible manager present during all high-risk operations",
                      ),
                      ...createYesNoNaInput(
                        "Work equipment used only within designated zones",
                      ),
                      ...createYesNoNaInput(
                        "Pedestrian traffic continuously monitored",
                      ),
                      ...createYesNoNaInput(
                        "Spotters deployed to guide pedestrians if necessary",
                      ),
                      ...createYesNoNaInput(
                        "Public notices (signs, alarms) are active and functional",
                      ),
                      ...createYesNoNaInput(
                        "Regular safety checks conducted during the day",
                      ),
                      ...createYesNoNaInput(
                        "Workplace cleared and barriers checked before departure",
                      ),
                      ...createYesNoNaInput(
                        "Tools and materials secured to prevent unauthorized access",
                      ),
                      ...createYesNoNaInput(
                        "Areas inspected to ensure safe for public use",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Pedestrian interference <br />
                          Probability: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Barriers, spotters, signage,
                          controlled paths
                        </>,
                        "pedestrian_interference",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Falling objects <br />
                          Probability: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Protective netting, secure tools
                          and materials
                        </>,
                        "falling_objects_urban",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Vehicle accidents <br />
                          Probability: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Traffic control, speed reduction,
                          zone separation
                        </>,
                        "vehicle_accidents",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Noise and dust <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Noise barriers, dust suppression,
                          off-peak scheduling
                        </>,
                        "noise_dust_urban",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment misuse <br />
                          Probability: Low <br />
                          Consequence: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Inspection, training, designated
                          zones
                        </>,
                        "equipment_misuse_urban",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Weather impact <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Monitor conditions, adjust
                          schedule, provide PPE
                        </>,
                        "weather_impact_urban",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Trips and slips on site <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Clear walkways, non-slip
                          footwear, housekeeping
                        </>,
                        "trips_slips_urban",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Underground hazards / utilities <br />
                          Probability: Low <br />
                          Consequence: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Mark utilities, follow safe
                          digging procedures
                        </>,
                        "underground_hazards",
                      ),
                    ],
                  },
                ],
                excavation: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Examine site for existing underground infrastructure (pipes, cables, etc.)",
                      ),
                      ...createYesNoNaInput(
                        "Obtain necessary permits from local authorities",
                      ),
                      ...createYesNoNaInput(
                        "Mark excavation area clearly and set up barriers",
                      ),
                      ...createYesNoNaInput(
                        "Conduct soil stability assessment and map landslide risk",
                      ),
                      ...createYesNoNaInput(
                        "Assess weather conditions affecting excavation",
                      ),
                      ...createYesNoNaInput(
                        "Workers wear helmets, reflective vests, and safety boots",
                      ),
                      ...createYesNoNaInput(
                        "Wear gloves and dust mask where harmful substances exist",
                      ),
                      ...createYesNoNaInput(
                        "Warning signal equipment available to all workers",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Follow established boundaries of digging area",
                      ),
                      ...createYesNoNaInput(
                        "Use safe excavation techniques to avoid soil collapse",
                      ),
                      ...createYesNoNaInput(
                        "Continuously check for potential hazards",
                      ),
                      ...createYesNoNaInput(
                        "Ensure effective communication between operators and ground crew",
                      ),
                      ...createYesNoNaInput(
                        "Confirm excavation area is secured and free of hazardous materials",
                      ),
                      ...createYesNoNaInput(
                        "Inspect to ensure no accidental damage occurred",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Soil collapse / trench collapse <br />
                          Likelihood: Medium <br />
                          Impact: Very High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Shoring, benching, slope
                          protection, daily checks
                        </>,
                        "soil_collapse",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Landslides or loose soil <br />
                          Likelihood: Medium <br />
                          Impact: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Soil assessment, weather
                          monitoring, restrict work in rain
                        </>,
                        "landslides",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Contact with underground utilities <br />
                          Likelihood: Low <br />
                          Impact: Very High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Pre-excavation surveys, utility
                          marking, safe digging
                        </>,
                        "underground_utilities",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Falling objects or equipment collisions{" "}
                          <br />
                          Likelihood: Medium <br />
                          Impact: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Barriers, communication, PPE
                          (helmets, vests, boots)
                        </>,
                        "falling_objects_excavation",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Gas leaks or hazardous substances
                          exposure <br />
                          Likelihood: Low <br />
                          Impact: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Gas detection, ventilation,
                          emergency procedures
                        </>,
                        "gas_hazards",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Slips, trips, and falls <br />
                          Likelihood: Medium <br />
                          Impact: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Clean area, mark uneven surfaces,
                          proper footwear
                        </>,
                        "slips_trips_excavation",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment malfunction <br />
                          Likelihood: Low <br />
                          Impact: Medium <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Regular inspection and
                          maintenance
                        </>,
                        "equipment_malfunction_excavation",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Adverse weather affecting safety <br />
                          Likelihood: Medium <br />
                          Impact: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Monitor forecasts, stop work
                          during storms
                        </>,
                        "weather_excavation",
                      ),
                    ],
                  },
                ],
                rock_blasting: [
                  {
                    title: "Before Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Confirm necessary permits for blasting have been obtained",
                      ),
                      ...createYesNoNaInput(
                        "Examine area for nearby buildings, pipelines, cables, or installations",
                      ),
                      ...createYesNoNaInput(
                        "Establish safety zones and provide clear signage",
                      ),
                      ...createYesNoNaInput(
                        "Assess weather conditions affecting blasting",
                      ),
                      ...createYesNoNaInput(
                        "Check condition of all blasting equipment",
                      ),
                      ...createYesNoNaInput(
                        "Store explosives in safe and approved manner",
                      ),
                      ...createYesNoNaInput(
                        "Sufficient first aid and firefighting equipment available",
                      ),
                      ...createYesNoNaInput(
                        "Use helmet, hearing protection, safety glasses, and dust mask",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Keep all unauthorized personnel out of security zone",
                      ),
                      ...createYesNoNaInput(
                        "Communicate with nearby businesses and neighbors about blasting times",
                      ),
                      ...createYesNoNaInput(
                        "Follow explosives manufacturer's instructions carefully",
                      ),
                      ...createYesNoNaInput(
                        "Ensure correct drilling and loading of holes",
                      ),
                      ...createYesNoNaInput(
                        "Perform final check before blasting",
                      ),
                      ...createYesNoNaInput(
                        "Monitor vibrations and noise levels during blasting",
                      ),
                      ...createYesNoNaInput(
                        "Conduct post-blast inspection to ensure area is safe",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Ignition failure <br />
                          Probability: Medium <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Control Measures: Use authorized personnel, follow
                          strict ignition procedures
                        </>,
                        "ignition_failure",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Exposure to noise <br />
                          Probability: High <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Enforce certified hearing protection
                        </>,
                        "noise_exposure_blasting",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Stone chips / flying debris <br />
                          Probability: Medium <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Control Measures: Enforce safety zones, use protective
                          barriers
                        </>,
                        "flying_debris",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Vibration damage to buildings <br />
                          Probability: Low <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Control Measures: Monitor with calibrated instruments,
                          adjust charge
                        </>,
                        "vibration_damage",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Bad weather <br />
                          Probability: Low <br />
                          Consequence: Moderate <br />
                          Risk Level: Low <br />
                          Control Measures: Postpone during thunderstorms or
                          unsafe conditions
                        </>,
                        "weather_blasting",
                      ),
                    ],
                  },
                ],
                sensitive_areas: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Identify and mark work area clearly with barriers and signs",
                      ),
                      ...createYesNoNaInput(
                        "Plan working hours to avoid critical periods (school/hospital hours)",
                      ),
                      ...createYesNoNaInput(
                        "Check that all equipment is in good condition and certified",
                      ),
                      ...createYesNoNaInput(
                        "Ensure emergency equipment is available on site",
                      ),
                      ...createYesNoNaInput(
                        "Wear helmet, safety shoes, and reflective vests",
                      ),
                      ...createYesNoNaInput(
                        "Provide respiratory protection if dust/chemicals involved",
                      ),
                      ...createYesNoNaInput(
                        "Wear hearing protection when using noisy equipment",
                      ),
                      ...createYesNoNaInput(
                        "Inform school/hospital management about work and schedule",
                      ),
                      ...createYesNoNaInput(
                        "Designate a contact person for communication",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Control pedestrian traffic and create safe walkways",
                      ),
                      ...createYesNoNaInput(
                        "Set up traffic manager where heavy transport poses risk",
                      ),
                      ...createYesNoNaInput("Reduce vehicle speed in the area"),
                      ...createYesNoNaInput(
                        "Use noise-reducing measures (mats, special equipment)",
                      ),
                      ...createYesNoNaInput(
                        "Schedule noisy work during least disruptive times",
                      ),
                      ...createYesNoNaInput(
                        "Monitor vibrations affecting hospital equipment or structures",
                      ),
                      ...createYesNoNaInput(
                        "Avoid hazardous chemicals near ventilation systems",
                      ),
                      ...createYesNoNaInput(
                        "Clean and secure tools and materials after use",
                      ),
                      ...createYesNoNaInput(
                        "Avoid storing heavy/unstable objects near public areas",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Pedestrian accidents (children, patients,
                          staff) <br />
                          Probability: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Clear walkways, barriers, signs,
                          spotters
                        </>,
                        "pedestrian_accidents_sensitive",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Noise disturbances affecting classes or
                          patient care <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Noise-reducing equipment,
                          off-peak scheduling
                        </>,
                        "noise_disturbance",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Material handling accidents <br />
                          Probability: Low <br />
                          Consequence: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Safe storage, secure tools,
                          lifting training
                        </>,
                        "material_handling",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Vibrations affecting hospital equipment{" "}
                          <br />
                          Probability: Low <br />
                          Consequence: Medium <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Monitor vibrations, adjust
                          methods
                        </>,
                        "vibrations_hospital",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Traffic accidents involving vehicles{" "}
                          <br />
                          Probability: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Traffic control, speed reduction,
                          traffic managers
                        </>,
                        "traffic_accidents_sensitive",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Unauthorized access to work area <br />
                          Probability: Low <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Barriers, signage, supervision
                        </>,
                        "unauthorized_access_sensitive",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Chemical exposure or dust <br />
                          Probability: Low <br />
                          Consequence: Medium <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Respiratory protection, avoid
                          near vents
                        </>,
                        "chemical_exposure_sensitive",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment malfunction <br />
                          Probability: Low <br />
                          Consequence: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Regular inspection, maintenance,
                          certified use
                        </>,
                        "equipment_malfunction_sensitive",
                      ),
                    ],
                  },
                ],
                infrastructure_pedestrians: [
                  {
                    title: "Pre-Task Checklist – Documentation",
                    inputs: [
                      ...createYesNoNaInput(
                        "Necessary permits and approvals for city construction work obtained",
                      ),
                      ...createYesNoNaInput(
                        "Emergency contact details and procedures available on-site",
                      ),
                      ...createYesNoNaInput(
                        "Workers trained in public safety and urban construction protocols",
                      ),
                      ...createYesNoNaInput(
                        "Toolbox talk conducted to outline roles and responsibilities",
                      ),
                      ...createYesNoNaInput(
                        "Emergency response roles assigned and understood by all team members",
                      ),
                      ...createYesNoNaInput(
                        "Equipment inspected for safety and compliance with urban standards",
                      ),
                      ...createYesNoNaInput(
                        "Barriers, fences, and signage installed to segregate pedestrians and work areas",
                      ),
                      ...createYesNoNaInput(
                        "Adequate lighting provided for night work",
                      ),
                    ],
                  },
                  {
                    title: "Site-Specific Risk Assessment",
                    inputs: [
                      ...createYesNoNaInput(
                        "Clear identification of pedestrian walkways and construction zones",
                      ),
                      ...createYesNoNaInput(
                        "Traffic control measures are in place for vehicles and pedestrians",
                      ),
                      ...createYesNoNaInput(
                        "Accessibility maintained for emergency services",
                      ),
                      ...createYesNoNaInput(
                        "Noise and dust levels monitored and minimized",
                      ),
                      ...createYesNoNaInput(
                        "Weather conditions assessed and accounted for",
                      ),
                      ...createYesNoNaInput(
                        "Impact on nearby businesses or residential areas evaluated",
                      ),
                      ...createYesNoNaInput(
                        "Proximity of heavy machinery to pedestrian zones considered",
                      ),
                      ...createYesNoNaInput(
                        "Risk of falling objects mitigated with nets or overhead protection",
                      ),
                      ...createYesNoNaInput(
                        "Procedures in place for work near underground utilities",
                      ),
                    ],
                  },
                  {
                    title: "Task Execution Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Supervisor present during all high-risk operations",
                      ),
                      ...createYesNoNaInput(
                        "Construction equipment operated only within designated zones",
                      ),
                      ...createYesNoNaInput(
                        "Continuous monitoring of pedestrian traffic near the site",
                      ),
                      ...createYesNoNaInput(
                        "Spotters deployed to guide pedestrians when needed",
                      ),
                      ...createYesNoNaInput(
                        "Public alerts (e.g., signs, audible warnings) operational",
                      ),
                      ...createYesNoNaInput(
                        "Regular safety checks conducted during the workday",
                      ),
                      ...createYesNoNaInput(
                        "Tools and materials secured to prevent access by unauthorized individuals",
                      ),
                      ...createYesNoNaInput(
                        "Site inspected to ensure safety for public access",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Pedestrian interference <br />
                          Likelihood: Medium <br />
                          Impact: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Use barriers, spotters, clearly
                          marked detours, signs, and alerts
                        </>,
                        "pedestrian_interference_infra",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Falling objects / debris <br />
                          Likelihood: Medium <br />
                          Impact: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Use nets, overhead protection,
                          secure tools and materials
                        </>,
                        "falling_objects_infra",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Traffic accidents near site <br />
                          Likelihood: Medium <br />
                          Impact: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Traffic control, warning signals,
                          barriers, coordination with authorities
                        </>,
                        "traffic_accidents_infra",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Unauthorized access to site <br />
                          Likelihood: Low <br />
                          Impact: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Fencing, locks, clear signage,
                          supervised entry points
                        </>,
                        "unauthorized_access_infra",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Noise and dust affecting public <br />
                          Likelihood: Medium <br />
                          Impact: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Noise-reducing equipment, dust
                          suppression, off-peak scheduling
                        </>,
                        "noise_dust_public_infra",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Heavy machinery proximity to pedestrians{" "}
                          <br />
                          Likelihood: Medium <br />
                          Impact: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Clear machinery zones, spotters,
                          safe distances
                        </>,
                        "machinery_proximity_infra",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Adverse weather impacts <br />
                          Likelihood: Low <br />
                          Impact: Medium <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Monitor forecasts, suspend work
                          if unsafe
                        </>,
                        "weather_impact_infra",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Underground utilities damage <br />
                          Likelihood: Low <br />
                          Impact: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Pre-work utility checks, marking,
                          safe excavation methods
                        </>,
                        "underground_utilities_infra",
                      ),
                    ],
                  },
                ],
                marine_construction: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Check that rescue equipment, such as life jackets and buoys, is available",
                      ),
                      ...createYesNoNaInput(
                        "Check weather forecasts and plan work in line with favorable conditions",
                      ),
                      ...createYesNoNaInput(
                        "Ensure all equipment and tools are corrosion-resistant and suitable for maritime environment",
                      ),
                      ...createYesNoNaInput(
                        "Establish emergency procedures for water rescue",
                      ),
                      ...createYesNoNaInput(
                        "Ensure all workers wear life jackets when working near water",
                      ),
                      ...createYesNoNaInput(
                        "Provide waterproof and windproof clothing for weather protection",
                      ),
                      ...createYesNoNaInput(
                        "Wear helmets and shoes with non-slip soles",
                      ),
                      ...createYesNoNaInput(
                        "Establish a communication network including emergency channels",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Create physical barriers to prevent falls into water",
                      ),
                      ...createYesNoNaInput(
                        "Ensure a lifeboat is available in the immediate vicinity",
                      ),
                      ...createYesNoNaInput(
                        "Perform regular inspections of ladders, railings, and safety equipment",
                      ),
                      ...createYesNoNaInput(
                        "Avoid overloading equipment on floating platforms",
                      ),
                      ...createYesNoNaInput(
                        "Secure all tools to prevent them from falling into the water",
                      ),
                      ...createYesNoNaInput(
                        "Use adapted lifting devices for maritime environments",
                      ),
                      ...createYesNoNaInput(
                        "Minimize waste and spills in the water",
                      ),
                      ...createYesNoNaInput(
                        "Monitor work to avoid damage to marine ecosystems",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Fall into water <br />
                          Probability: High <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Mitigation Measures: Life jackets, buoys, barriers,
                          spotters, rescue plan
                        </>,
                        "fall_into_water",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Bad weather conditions <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Mitigation Measures: Monitor forecasts, plan
                          accordingly, provide protective clothing
                        </>,
                        "bad_weather_marine",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Corrosion on equipment <br />
                          Probability: Low <br />
                          Consequence: Medium <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Use corrosion-resistant tools,
                          regular inspections
                        </>,
                        "corrosion_equipment",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Boat accidents <br />
                          Probability: Low <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Safe boat operation training,
                          maintain lifeboats, experienced operators
                        </>,
                        "boat_accidents",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Environmental pollution <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Mitigation Measures: Eco-friendly products, prevent
                          spills, monitor marine environment
                        </>,
                        "environmental_pollution_marine",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Slips, trips, and falls <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Non-slip footwear, secure
                          platforms, clear walkways
                        </>,
                        "slips_trips_marine",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Tool or equipment falling into water{" "}
                          <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Secure tools with tethers,
                          perform regular checks
                        </>,
                        "tools_falling_water",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Worker fatigue / exposure <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Schedule breaks, provide shelter,
                          ensure hydration and PPE
                        </>,
                        "worker_fatigue_marine",
                      ),
                    ],
                  },
                ],
                lifting_operations: [
                  {
                    title: "Pre-Operation Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Lifting plan prepared and reviewed",
                      ),
                      ...createYesNoNaInput(
                        "Required permits (e.g., hot work, confined space) obtained",
                      ),
                      ...createYesNoNaInput(
                        "Equipment certifications verified and up to date",
                      ),
                      ...createYesNoNaInput(
                        "Operator and riggers have valid certifications",
                      ),
                      ...createYesNoNaInput(
                        "Toolbox talk conducted, and roles/responsibilities assigned",
                      ),
                      ...createYesNoNaInput("Emergency response plan reviewed"),
                      ...createYesNoNaInput(
                        "Crane inspected for defects (mechanical, structural)",
                      ),
                      ...createYesNoNaInput(
                        "Slings, shackles, and lifting accessories inspected and confirmed suitable",
                      ),
                      ...createYesNoNaInput(
                        "Load weight confirmed to be within crane capacity",
                      ),
                      ...createYesNoNaInput(
                        "Communication devices evaluated and functional (e.g., radios)",
                      ),
                    ],
                  },
                  {
                    title: "Site-Specific Risk Assessment",
                    inputs: [
                      ...createYesNoNaInput(
                        "Ground conditions verified to support crane and load",
                      ),
                      ...createYesNoNaInput(
                        "Surrounding hazards identified (overhead power lines, weather)",
                      ),
                      ...createYesNoNaInput(
                        "Work area barricaded and signage placed",
                      ),
                      ...createYesNoNaInput(
                        "Swing radius identified and marked",
                      ),
                      ...createYesNoNaInput(
                        "Environmental factors assessed (wind speed, visibility)",
                      ),
                    ],
                  },
                  {
                    title: "Lifting Operation Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Lift supervisor present and overseeing operation",
                      ),
                      ...createYesNoNaInput(
                        "Load chart referred to for every lift",
                      ),
                      ...createYesNoNaInput(
                        "Spotters in place with a clear line of sight",
                      ),
                      ...createYesNoNaInput(
                        "Communication signals established and followed",
                      ),
                      ...createYesNoNaInput(
                        "Emergency stop procedures rehearsed",
                      ),
                      ...createYesNoNaInput(
                        "PPE worn by all personnel (helmets, gloves, high-visibility vests)",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment malfunction <br />
                          Likelihood: Medium <br />
                          Impact: Critical <br />
                          Risk Level: High <br />
                          Mitigation Measures: Thorough pre-use inspections,
                          current certifications
                        </>,
                        "equipment_malfunction_lifting",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Overloading crane <br />
                          Likelihood: Low <br />
                          Impact: Critical <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Confirm load vs. capacity, use
                          load charts for every lift
                        </>,
                        "overloading_crane",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Poor ground conditions <br />
                          Likelihood: Medium <br />
                          Impact: Serious <br />
                          Risk Level: High <br />
                          Mitigation Measures: Verify stability, use mats or
                          supports as needed
                        </>,
                        "poor_ground_conditions",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Weather-related hazards <br />
                          Likelihood: Medium <br />
                          Impact: Serious <br />
                          Risk Level: High <br />
                          Mitigation Measures: Monitor wind/visibility, postpone
                          if unsafe
                        </>,
                        "weather_lifting",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Communication failure <br />
                          Likelihood: Medium <br />
                          Impact: Serious <br />
                          Risk Level: High <br />
                          Mitigation Measures: Test radios/signals, establish
                          clear protocols
                        </>,
                        "communication_failure_lifting",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Falling load <br />
                          Likelihood: Low <br />
                          Impact: Critical <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Proper rigging, secure
                          connections, use spotters
                        </>,
                        "falling_load",
                      ),
                    ],
                  },
                ],
                work_at_height: [
                  {
                    title: "Pre-Work Requirements",
                    inputs: [
                      ...createYesNoNaInput(
                        "Perform a detailed risk assessment",
                      ),
                      ...createYesNoNaInput(
                        "Ensure that necessary permits are in place",
                      ),
                      ...createYesNoNaInput(
                        "Plan the work considering weather conditions and wind strength",
                      ),
                      ...createYesNoNaInput(
                        "Check ladders, scaffolding, and lifting equipment for damage and stability",
                      ),
                      ...createYesNoNaInput(
                        "Ensure scaffolding and platforms are correctly installed and certified",
                      ),
                      ...createYesNoNaInput(
                        "Check that fall prevention systems (harnesses, ropes, anchor points) are in good condition",
                      ),
                      ...createYesNoNaInput(
                        "Delimit and mark areas where work is taking place at height",
                      ),
                      ...createYesNoNaInput(
                        "Ensure safe access routes to the work point",
                      ),
                      ...createYesNoNaInput(
                        "Communicate with personnel on the ground about safety zones",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Wear personal protective equipment (helmet, harness, safety shoes)",
                      ),
                      ...createYesNoNaInput(
                        "Secure all tools to avoid falling objects",
                      ),
                      ...createYesNoNaInput(
                        "Maintain three-point contact on ladders",
                      ),
                      ...createYesNoNaInput(
                        "Maintain communication between workers at height and on the ground",
                      ),
                      ...createYesNoNaInput(
                        "Ensure rescue plans and equipment are available",
                      ),
                      ...createYesNoNaInput(
                        "Have trained rescue personnel available on site",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Fall from height <br />
                          Probability: High <br />
                          Consequence: Critical <br />
                          Risk Level: Very High <br />
                          Control Measures: Full fall protection (harness,
                          anchors), secure scaffolding
                        </>,
                        "fall_from_height",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Falling objects <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Tool lanyards, helmets, debris nets
                        </>,
                        "falling_objects_height",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Bad weather <br />
                          Probability: Low <br />
                          Consequence: Moderate <br />
                          Risk Level: Low <br />
                          Control Measures: Postpone work during strong winds or
                          heavy rain
                        </>,
                        "bad_weather_height",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment failure <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Control Measures: Inspect ladders, lifts, scaffolding
                          before each use
                        </>,
                        "equipment_failure_height",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Lack of competence <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Control Measures: Certified training in working at
                          height and rescue
                        </>,
                        "lack_of_competence_height",
                      ),
                    ],
                  },
                ],
              },
            },
          ],
          enviEquipment_electrical: [
            {
              label: "Checklist Subtype",
              size: "full",
              name: "subtype",
              type: "select",
              options: [
                {
                  label:
                    "Ergonomics And Safe Handling Of Heavy Objects Safety Checklist",
                  value: "ergonomics_heavy_handling",
                },
                {
                  label: "Handling Vibrating Equipment Safety Checklist",
                  value: "vibrating_equipment",
                },
                {
                  label: "Working In Confined Spaces Safety Checklist",
                  value: "confined_spaces",
                },
                {
                  label: "Working Near High Voltage Equipment Safety Checklist",
                  value: "high_voltage",
                },
                {
                  label:
                    "Electrical Work In Industrial Or Construction Site Environments Safety Checklist",
                  value: "electrical_work",
                },
                {
                  label: "Hot Work In Industrial Environments Safety Checklist",
                  value: "hot_work",
                },
              ],
              onValue: {
                ergonomics_heavy_handling: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Identified heavy objects to be managed",
                      ),
                      ...createYesNoNaInput(
                        "Assessed necessary lifting aids (cranes, trolleys, etc.)",
                      ),
                      ...createYesNoNaInput(
                        "Planned workflow to reduce unnecessary lifting",
                      ),
                      ...createYesNoNaInput(
                        "Good lighting and a tidy work area",
                      ),
                      ...createYesNoNaInput(
                        "Heavy lifting equipment is function evaluated and ready for use",
                      ),
                      ...createYesNoNaInput(
                        "Workers are wearing necessary PPE, including gloves and safety shoes",
                      ),
                      ...createYesNoNaInput(
                        "Customized ergonomic equipment available (e.g., support belts)",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Workstations adjusted to ergonomic height",
                      ),
                      ...createYesNoNaInput(
                        "Breaks planned to reduce muscle fatigue",
                      ),
                      ...createYesNoNaInput(
                        "Risk of dropping heavy objects is minimized",
                      ),
                      ...createYesNoNaInput(
                        "Stable floor conditions ensured for safe movements",
                      ),
                      ...createYesNoNaInput(
                        "Training in ergonomic lifting techniques completed",
                      ),
                      ...createYesNoNaInput(
                        "Workers informed about emergency procedures",
                      ),
                      ...createYesNoNaInput(
                        "Lifting is performed by a sufficient number of workers to distribute the load",
                      ),
                      ...createYesNoNaInput(
                        "Assistive devices such as trolleys and lifting carts are used where possible",
                      ),
                      ...createYesNoNaInput(
                        "Continuous monitoring of work to avoid dangerous situations",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Incorrect lifting technique <br />
                          Likelihood: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Provide ergonomic lifting
                          training, demonstrations, and refresher courses
                        </>,
                        "incorrect_lifting",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Muscle strain / musculoskeletal injury{" "}
                          <br />
                          Likelihood: Medium <br />
                          Consequence: High <br />
                          Risk Level: High <br />
                          Mitigation Measures: Plan workflow to reduce
                          repetitive lifting, schedule breaks, use lifting aids
                        </>,
                        "muscle_strain",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Heavy objects slip / fall <br />
                          Likelihood: Low <br />
                          Consequence: High <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Use non-slip surfaces, secure
                          grips, proper footwear, and lifting aids
                        </>,
                        "objects_slip",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Lack of use of lifting equipment <br />
                          Likelihood: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Ensure availability and
                          accessibility of cranes, trolleys, hoists; check
                          compliance
                        </>,
                        "no_lifting_equipment",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Overexertion / fatigue <br />
                          Likelihood: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Rotate tasks, enforce breaks, and
                          check workers for signs of fatigue
                        </>,
                        "overexertion",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Unsafe workstation height / layout <br />
                          Likelihood: Low <br />
                          Consequence: Medium <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Adjust workstations to ergonomic
                          height and layout to minimize strain
                        </>,
                        "unsafe_workstation",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Slips, trips, and falls <br />
                          Likelihood: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Keep work area clean and
                          well-lit, remove obstacles, and ensure stable floor
                          surfaces
                        </>,
                        "slips_trips_ergo",
                      ),
                    ],
                  },
                ],
                vibrating_equipment: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "All vibrating equipment is kept and inspected before use",
                      ),
                      ...createYesNoNaInput(
                        "The vibration level of the equipment has been assessed and documented",
                      ),
                      ...createYesNoNaInput(
                        "The use of equipment that reduces vibration levels is prioritized",
                      ),
                      ...createYesNoNaInput(
                        "Workers have access to vibration-damping gloves",
                      ),
                      ...createYesNoNaInput(
                        "Hearing protection is available to protect against the noise level from the equipment",
                      ),
                      ...createYesNoNaInput(
                        "Appropriate work shoes are available to minimize vibration transmission through the feet",
                      ),
                      ...createYesNoNaInput(
                        "Emergency procedures have been reviewed",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Limit the duration of continuous use of vibrating equipment (e.g., breaks every 20–30 minutes)",
                      ),
                      ...createYesNoNaInput(
                        "The work is carried out in an ergonomically correct working environment to reduce strain",
                      ),
                      ...createYesNoNaInput(
                        "Any deviations from normal vibration levels are reported immediately",
                      ),
                      ...createYesNoNaInput(
                        "Equipment is inspected and maintained after use",
                      ),
                      ...createYesNoNaInput(
                        "Workers’ health is checked for signs of vibration-related injuries",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Hand-arm vibration syndrome (HAVS) <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Limit usage time, provide
                          vibration-damping gloves, rotate tasks to reduce
                          exposure
                        </>,
                        "havs_risk",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Musculoskeletal injuries <br />
                          Probability: Medium <br />
                          Consequence: Medium <br />
                          Risk Level: Medium <br />
                          Control Measures: Ergonomic training, correct posture,
                          regular breaks, proper handling techniques
                        </>,
                        "musculoskeletal_injuries",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Hearing damage <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Provide hearing protection, check
                          noise levels, implement noise-reducing measures
                        </>,
                        "hearing_damage",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment malfunction <br />
                          Probability: Low <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Control Measures: Pre-use inspection, maintenance
                          schedule, report deviations immediately
                        </>,
                        "equipment_malfunction_vib",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Slips, trips, falls during operation{" "}
                          <br />
                          Probability: Low <br />
                          Consequence: Medium <br />
                          Risk Level: Low <br />
                          Control Measures: Ensure proper footwear, keep work
                          area clean and dry
                        </>,
                        "slips_trips_vib",
                      ),
                    ],
                  },
                ],
                confined_spaces: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Identify specific hazards, including oxygen deficiency, toxic gases, or risk of flooding",
                      ),
                      ...createYesNoNaInput(
                        "Check whether working in a confined space requires special permits",
                      ),
                      ...createYesNoNaInput(
                        "Ensure access to appropriate personal protective equipment (helmet, respirator, harness, gloves, and non-slip shoes)",
                      ),
                      ...createYesNoNaInput(
                        "Check ventilation equipment and make sure it is working properly",
                      ),
                      ...createYesNoNaInput(
                        "Have monitoring equipment available to measure oxygen levels and the presence of hazardous gases",
                      ),
                      ...createYesNoNaInput(
                        "Prepare a specific rescue plan for the confined space",
                      ),
                      ...createYesNoNaInput(
                        "Ensure that all personnel are trained in emergency evacuation and rescue techniques",
                      ),
                      ...createYesNoNaInput(
                        "Identify and mark safe escape routes and emergency exits",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Check gas levels continuously using monitoring equipment",
                      ),
                      ...createYesNoNaInput(
                        "Maintain adequate ventilation throughout the work process",
                      ),
                      ...createYesNoNaInput(
                        "Limit the number of people in the confined space to the necessary minimum",
                      ),
                      ...createYesNoNaInput(
                        "Establish a clear line of communication between personnel inside and outside the confined space",
                      ),
                      ...createYesNoNaInput(
                        "Keep a resolute sentry outside for quick response in case of emergencies",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Oxygen deficiency <br />
                          Probability: High <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Mitigation Measures: Use gas meters, maintain
                          ventilation, continuous monitoring
                        </>,
                        "oxygen_deficiency",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Exposure to toxic gases <br />
                          Probability: Medium <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Mitigation Measures: Use respiratory protection,
                          continuous gas monitoring
                        </>,
                        "toxic_gases",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Poor communication <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Use communication equipment,
                          assign dedicated sentry posts
                        </>,
                        "poor_communication_confined",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Difficult evacuation <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Prepare detailed rescue plan,
                          train personnel in emergency evacuation
                        </>,
                        "difficult_evacuation",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Overcrowding in confined space <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Limit personnel to necessary
                          minimum, maintain clear access routes
                        </>,
                        "overcrowding",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment failure <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Inspect and maintain ventilation
                          and monitoring equipment regularly
                        </>,
                        "equipment_failure_confined",
                      ),
                    ],
                  },
                ],
                high_voltage: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "The power source is switched off and secured (locked and tagged) before work starts",
                      ),
                      ...createYesNoNaInput(
                        "The work area is demarcated to prevent unauthorized access",
                      ),
                      ...createYesNoNaInput(
                        "Test equipment to confirm absence of voltage is available and in good condition",
                      ),
                      ...createYesNoNaInput(
                        "Approved insulating gloves and boots available and in use",
                      ),
                      ...createYesNoNaInput(
                        "Face shield to protect against arcs and electric shock",
                      ),
                      ...createYesNoNaInput(
                        "Flame-resistant clothing to reduce the risk of arcing",
                      ),
                      ...createYesNoNaInput(
                        "Workers are trained in working near high-voltage equipment and emergency procedures",
                      ),
                      ...createYesNoNaInput(
                        "The security plan has been reviewed and shared via NordSafe EHS",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Always keep a safe distance from high voltage lines and equipment",
                      ),
                      ...createYesNoNaInput(
                        "Use grounding equipment where necessary to prevent accidents",
                      ),
                      ...createYesNoNaInput(
                        "Verify continuous absence of voltage before handling",
                      ),
                      ...createYesNoNaInput(
                        "Have a designated safety guard to monitor the work",
                      ),
                      ...createYesNoNaInput(
                        "Maintain continuous communication with the team regarding changes in working conditions",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Exposure to high voltage <br />
                          Probability: High <br />
                          Consequence: Critical <br />
                          Risk Level: Very High <br />
                          Mitigation Measures: Power off, apply grounding device
                        </>,
                        "exposure_high_voltage",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Arc flash hazard <br />
                          Probability: Medium <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Mitigation Measures: Use flame-resistant PPE
                        </>,
                        "arc_flash_hazard",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Unauthorized access <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Lock and demarcate the work area
                        </>,
                        "unauthorized_access_hv",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Lock/tag system error <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Double check lock/tag system
                          before work
                        </>,
                        "lock_tag_error",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment failure <br />
                          Probability: Low <br />
                          Consequence: Serious <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Inspect and evaluate all
                          equipment before starting work
                        </>,
                        "equipment_failure_hv",
                      ),
                    ],
                  },
                ],
                electrical_work: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Check that all electrical equipment and tools are inspected and in good condition",
                      ),
                      ...createYesNoNaInput(
                        "Establish safety zones with warning signs to shield work from others",
                      ),
                      ...createYesNoNaInput(
                        "Examine existing electrical systems to identify potential hazards",
                      ),
                      ...createYesNoNaInput(
                        "Ensure that workers wear insulating gloves and boots",
                      ),
                      ...createYesNoNaInput(
                        "Provide safety glasses for protection against sparks and arcs",
                      ),
                      ...createYesNoNaInput(
                        "Use fire-resistant clothing to reduce the risk of short circuits",
                      ),
                      ...createYesNoNaInput(
                        "Ensure that all workers are trained in emergency procedures for electrical accidents",
                      ),
                      ...createYesNoNaInput(
                        "Establish a clear communication network for workers and supervisory personnel",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Turn off power and use lockout-tagout procedures before starting work",
                      ),
                      ...createYesNoNaInput(
                        "Work at a safe distance from live electrical wires and equipment",
                      ),
                      ...createYesNoNaInput(
                        "Continuously monitor the grounding and insulation levels in the work area",
                      ),
                      ...createYesNoNaInput(
                        "Use the two-person rule for critical electrical work",
                      ),
                      ...createYesNoNaInput(
                        "Avoid working in wet or damp conditions to reduce the risk of electric shock",
                      ),
                      ...createYesNoNaInput(
                        "Ensure access to first aid equipment and an AED nearby",
                      ),
                      ...createYesNoNaInput(
                        "Confirm that all work is complete and the power can be turned on safely",
                      ),
                      ...createYesNoNaInput(
                        "Inspect the area to ensure that no hazardous materials or equipment remain",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Power surge <br />
                          Probability: High <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Mitigation Measures: Wear insulating PPE, de-energize
                          circuits, verify equipment ratings, use surge
                          protection
                        </>,
                        "power_surge",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Power arc / arc flash <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Wear fire-resistant clothing,
                          face shields, maintain safe distances, use insulating
                          tools
                        </>,
                        "arc_flash_electrical",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Fire <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Monitor connections, avoid
                          overloaded circuits, keep fire extinguishers nearby
                        </>,
                        "fire_electrical",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Equipment failure <br />
                          Probability: Medium <br />
                          Consequence: Moderate <br />
                          Risk Level: Low <br />
                          Mitigation Measures: Conduct routine inspections,
                          maintenance, and proper storage of tools
                        </>,
                        "equipment_failure_electrical",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Electric shock <br />
                          Probability: Medium <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Mitigation Measures: Use insulated gloves/boots,
                          lockout-tagout procedures, avoid wet conditions
                        </>,
                        "electric_shock",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Miscommunication <br />
                          Probability: Low <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Establish clear communication
                          protocols, brief all workers before tasks, use hand
                          signals
                        </>,
                        "miscommunication_electrical",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Inadequate grounding / insulation <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Mitigation Measures: Continuously monitor grounding,
                          insulation levels, and use voltage detectors
                        </>,
                        "inadequate_grounding",
                      ),
                    ],
                  },
                ],
                hot_work: [
                  {
                    title: "Pre-Work Checklist",
                    inputs: [
                      ...createYesNoNaInput(
                        "Hot work permit issued and signed",
                      ),
                      ...createYesNoNaInput(
                        "HSE plan updated with specific measures for hot work",
                      ),
                      ...createYesNoNaInput(
                        "Fire extinguishing equipment is available and evaluated for functionality",
                      ),
                      ...createYesNoNaInput(
                        "Personal protective equipment (PPE) such as fire-resistant clothing, gloves, and safety glasses available",
                      ),
                      ...createYesNoNaInput(
                        "Emergency equipment such as first aid kits placed strategically",
                      ),
                      ...createYesNoNaInput(
                        "Combustible materials removed or adequately shielded",
                      ),
                      ...createYesNoNaInput(
                        "Access to emergency exits clearly marked and free from obstacles",
                      ),
                      ...createYesNoNaInput(
                        "Adequate ventilation is provided to manage fumes and gases",
                      ),
                      ...createYesNoNaInput(
                        "Assessment of nearby combustible structures or materials completed",
                      ),
                      ...createYesNoNaInput(
                        "Potential sources of ignition found and controlled",
                      ),
                      ...createYesNoNaInput(
                        "Area checked for explosive atmosphere (gas, vapor, or dust)",
                      ),
                      ...createYesNoNaInput(
                        "Employees were informed about emergency procedures and escape routes",
                      ),
                    ],
                  },
                  {
                    title: "During Work",
                    inputs: [
                      ...createYesNoNaInput(
                        "Fire watch present during the entire operation",
                      ),
                      ...createYesNoNaInput(
                        "Continuous monitoring of the temperature in the work area",
                      ),
                      ...createYesNoNaInput(
                        "Minimization of sparks by using shielding",
                      ),
                      ...createYesNoNaInput(
                        "Fire watch kept for at least 30 minutes after completion of work",
                      ),
                      ...createYesNoNaInput(
                        "Work area inspected and approved as safe before leaving",
                      ),
                    ],
                  },
                  {
                    title: "Risk Assessment Table",
                    inputs: [
                      createPendingDoneInput(
                        <>
                          Risk Factor: Fire in a nearby area <br />
                          Probability: Medium <br />
                          Consequence: Critical <br />
                          Risk Level: High <br />
                          Control Measures: Remove or shield flammable
                          materials, maintain fire watch
                        </>,
                        "fire_nearby",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Explosion due to flammable gases/vapors{" "}
                          <br />
                          Probability: Low <br />
                          Consequence: Critical <br />
                          Risk Level: Medium <br />
                          Control Measures: Test for explosive atmosphere, use
                          gas detectors, ensure proper ventilation
                        </>,
                        "explosion_flammable",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Burns to workers <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Use fire-resistant PPE (clothing,
                          gloves, face shield)
                        </>,
                        "burns_workers",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Inhalation of fumes <br />
                          Probability: Medium <br />
                          Consequence: Serious <br />
                          Risk Level: High <br />
                          Control Measures: Ensure local exhaust ventilation,
                          provide respiratory protection if needed
                        </>,
                        "inhalation_fumes",
                      ),
                      createPendingDoneInput(
                        <>
                          Risk Factor: Damage to nearby equipment <br />
                          Probability: Low <br />
                          Consequence: Serious <br />
                          Risk Level: Medium <br />
                          Control Measures: Shield nearby equipment, keep safe
                          distances
                        </>,
                        "equipment_damage_hot_work",
                      ),
                    ],
                  },
                ],
              },
            },
          ],
        },
      },
    ],
  },
];
