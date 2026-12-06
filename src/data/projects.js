// `category` becomes a filter chip. Add an object to add a project.
export const projects = [
  {
    id: 'fixflow', name: 'FixFlow', category: 'Backend',
    fullName: 'FixFlow – Smart Complaint & Issue Resolution System',
    summary: 'Complaint management REST API with JWT auth, role-based access and Swagger docs.',
    details: [
      'Centralized REST API for complaint submission, assignment, tracking and resolution.',
      'JWT authentication, password hashing and role-based access for USER, STAFF and ADMIN.',
      'DTO validation, structured error handling and Swagger API docs.',
      'Full complaint lifecycle: status tracking, resolution confirmation and reopening.',
    ],
    stack: 'NestJS · TypeScript · PostgreSQL · TypeORM · JWT · Swagger',
  },
  {
    id: 'eballot', name: 'eBallot', category: 'Web',
    fullName: 'eBallot – Online Voting Management System',
    summary: 'Online voting system with voter registration and unique voter IDs.',
    details: [
      'Web-based voting system for secure and transparent online elections.',
      'Voter registration and unique voter ID-based voting.',
      'Structured and accessible digital voting experience.',
    ],
    stack: 'HTML · CSS · JavaScript · PHP',
  },
  {
    id: 'football', name: 'Football Club Management', category: 'Desktop',
    fullName: 'Football Club Management System',
    summary: 'Application to organize and manage club information.',
    details: ['Football club management application built with C#.', 'Organizes and manages club-related information in one system.'],
    stack: 'C#',
  },
  {
    id: 'qa', name: 'Prostuti App QA', category: 'QA',
    fullName: 'Manual QA & Software Testing – Prostuti App',
    summary: 'Test plan and module-wise test cases for a multi-role learning platform.',
    details: [
      'Helped prepare a structured Software Test Plan for a multi-role secure learning management platform.',
      'Module-wise test case preparation and documentation.',
      'Joined project review meetings with industry professionals.',
      'Contributed to testing schedule finalization and approval coordination.',
    ],
    stack: 'Test Planning · Test Case Design · QA Coordination',
  },
];
