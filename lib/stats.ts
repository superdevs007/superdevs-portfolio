// Static base values (year founded)
const COMPANY_FOUNDED_YEAR = 2016;
const BASE_PROJECTS = 150;
const BASE_CLIENTS = 50;
const BASE_SATISFACTION = 99;

// Calculate years of experience dynamically
export function getYearsExperience(): number {
  return new Date().getFullYear() - COMPANY_FOUNDED_YEAR;
}

// Calculate projects delivered with annual growth
export function getProjectsDelivered(): number {
  const yearsActive = getYearsExperience();
  // Growth factor: increase by 10 projects per year
  const growthFactor = yearsActive * 10;
  return BASE_PROJECTS + growthFactor;
}

// Calculate happy clients with annual growth
export function getHappyClients(): number {
  const yearsActive = getYearsExperience();
  // Growth factor: increase by 5 clients per year
  const growthFactor = yearsActive * 5;
  return BASE_CLIENTS + growthFactor;
}

// Client satisfaction rate (stays consistent or slightly improves)
export function getClientSatisfaction(): number {
  return BASE_SATISFACTION; // Can add logic to improve over time if desired
}

// Get all stats as an array
export function getStats() {
  return [
    { value: `${getProjectsDelivered()}+`, label: "Projects Delivered" },
    { value: `${getHappyClients()}+`, label: "Happy Clients" },
    { value: `${getYearsExperience()}+`, label: "Years Experience" },
    { value: `${getClientSatisfaction()}%`, label: "Client Satisfaction" },
  ];
}

// Alternative: Get stats as an object
export function getStatsObject() {
  return {
    projectsDelivered: getProjectsDelivered(),
    happyClients: getHappyClients(),
    yearsExperience: getYearsExperience(),
    clientSatisfaction: getClientSatisfaction(),
  };
}
