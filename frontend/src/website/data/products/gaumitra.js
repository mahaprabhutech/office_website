export default {
  logo: '/images/gau-mitra.png',
  eyebrow: 'Animal Welfare · Emergency Response · GPS Operations',
  productType: 'Social Impact Platform',
  tagline:
    'A location-first rescue platform that connects emergency reporting, ambulance movement, veterinary care and shelter coordination.',
  heroHighlights: [
    { value: 'GPS', label: 'Location-aware emergency reporting' },
    { value: 'Live', label: 'Ambulance & case movement visibility' },
    { value: '360°', label: 'Case, medical, medicine & shelter records' },
    { value: 'Audit', label: 'Traceable actions and closure evidence' },
  ],
  problem:
    'Animal rescue can become slow and difficult to verify when a reporter does not know the exact address, teams depend on disconnected calls or messages, ambulance movement is not visible, and treatment or shelter records are stored in different places.',
  solution:
    'GauMitra creates one coordinated operational flow from the first emergency report to final closure. Location, evidence, dispatch, GPS status, treatment, medicine, gaushala capacity and management reporting are connected around the same case.',
  featureGroups: [
    {
      number: '01',
      title: 'Emergency Reporting',
      description:
        'Simple reporting designed for a person who may be standing at an unknown or rural location.',
      items: [
        'Current GPS location or manual address entry',
        'District, block, road/area and landmark details',
        'Animal type, condition, report type and severity',
        'Photo evidence before dispatch',
        'Case confirmation and status visibility',
      ],
    },
    {
      number: '02',
      title: 'Dispatch & Ambulance GPS',
      description:
        'A dispatch layer for assigning a vehicle and keeping the trip connected to the emergency case.',
      items: [
        'Ambulance assignment and availability',
        'Registered GPS device / vehicle mapping',
        'Live latitude, longitude, speed and last update',
        'Stale/offline GPS exception visibility',
        'Route history, trip kilometres and movement review',
      ],
    },
    {
      number: '03',
      title: 'Medical Operations',
      description:
        'Structured workflows for veterinary response, treatment evidence and medicine control.',
      items: [
        'Medical Admin dashboard and assigned cases',
        'Doctor, paravet, pharmacist, driver and support staff',
        'Prescription, treatment notes and closure evidence',
        'Medicine batches, stock transactions and low-stock alerts',
        'Trip, fuel and operational MIS foundations',
      ],
    },
    {
      number: '04',
      title: 'Gaushala & Shelter Network',
      description:
        'Capacity and service information to support transport and shelter decisions after rescue.',
      items: [
        'Gaushala registration and verification status',
        'Total and available capacity tracking',
        'Doctor, rescue vehicle, food and temporary shelter support',
        'Assigned case coordination',
        'Public or authorised gaushala discovery views',
      ],
    },
    {
      number: '05',
      title: 'Administration & Accountability',
      description: 'Role-scoped tools for district operations and programme management.',
      items: [
        'Super Admin and District Admin controls',
        'Case assignment, accept/reject/reached/completed timestamps',
        'Case action logs with notes and location metadata',
        'District/facility filters and fleet status',
        'Authorised reporting for response time and operational review',
      ],
    },
    {
      number: '06',
      title: 'Public & Field Experience',
      description:
        'A mobile-first experience for reporting, field response and transparent service access.',
      items: [
        'React Native mobile application',
        'Push notification workflow',
        'Addresses and emergency contacts',
        'Live cases and public information pages',
        'Farmer-friendly and field-friendly interaction patterns',
      ],
    },
  ],
  stakeholders: [
    {
      title: 'Citizen / Volunteer',
      text: 'Reports an injured or stray animal with current location and evidence.',
    },
    {
      title: 'Field Responder',
      text: 'Receives the case, travels to the location and updates rescue progress.',
    },
    {
      title: 'Medical Team',
      text: 'Records treatment, prescription, medicine use and case closure information.',
    },
    { title: 'Gaushala', text: 'Supports shelter, capacity and handover when transport is required.' },
    {
      title: 'District / Programme Admin',
      text: 'Monitors cases, fleet activity, exceptions, service quality and MIS.',
    },
  ],
  workflow: [
    'Report emergency with GPS, address, condition and photos',
    'Validate location and route the case to the responsible operations team',
    'Assign ambulance / response team',
    'Track en-route movement and GPS freshness',
    'Mark arrival, rescue / treatment and transport when required',
    'Record prescription, shelter handover and closure media',
    'Retain complete history for MIS, review and audit',
  ],
  roadmap: [
    {
      phase: 'Phase 1',
      title: 'Rescue Foundation',
      text: 'Authentication, reporting, role-scoped dashboards, case lifecycle and evidence.',
    },
    {
      phase: 'Phase 2',
      title: 'Operational Control',
      text: 'Ambulance GPS, trip history, medical staff, medicines and response monitoring.',
    },
    {
      phase: 'Phase 3',
      title: 'Welfare Network',
      text: 'Gaushala capacity, district coordination, notifications and public transparency.',
    },
    {
      phase: 'Phase 4',
      title: 'Scale & Intelligence',
      text: 'Analytics, integrations, hardening, MIS and broader department/NGO deployment.',
    },
  ],
  architecture: [
    { label: 'Mobile & Web', value: 'Citizen app · Field app · Public website · Admin portals' },
    { label: 'Application Layer', value: 'Laravel APIs · Role-based workflows · Notifications' },
    {
      label: 'Operations Data',
      value: 'Cases · Assignments · Logs · Media · Medicines · Trips · Gaushalas',
    },
    { label: 'Location Layer', value: 'GPS devices · Maps · Route history · GPS freshness' },
    {
      label: 'Security & Recovery',
      value: 'Authentication · HTTPS/TLS · audit trail · backup & restore controls',
    },
  ],
  security: [
    'Role-based access for operational, district, gaushala and medical responsibilities',
    'Authenticated APIs with input validation and scoped resource access',
    'HTTPS/TLS for data in transit and protected environment credentials',
    'GPS device mapping so unknown or invalid device identifiers can be rejected or flagged',
    'Audit-friendly case/action logs and retained trip/location history for authorised review',
    'Backup, recovery and incident-management controls for critical operational data',
  ],
  outcomes: [
    'Reduce location ambiguity during emergency reporting',
    'Improve dispatch visibility and response coordination',
    'Keep rescue, treatment and transport evidence in one case history',
    'Support medical inventory, fleet and shelter decisions from structured data',
    'Provide management information for authorised service review and improvement',
  ],
};
