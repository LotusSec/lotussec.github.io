export type Project = {
  name: string;
  category: string;
  description: string;
  highlights?: string[];
  technologies?: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

export type FocusArea = {
  title: string;
  description: string;
};

const GITHUB_USER = "custodio-osint";
const repo = (name: string) => `https://github.com/${GITHUB_USER}/${name}`;

export const profile = {
  name: "Custódio",
  role: "Digital Investigator · OSINT",
  location: "São Paulo, Brazil",
};

export const focusAreas: FocusArea[] = [
  {
    title: "OSINT",
    description:
      "Collecting and cross-referencing publicly available information: usernames, emails, phone numbers, domains and IPs.",
  },
  {
    title: "Digital investigation",
    description:
      "Structuring findings, following digital footprints and turning scattered data into a clear, documented picture.",
  },
  {
    title: "Investigation tooling",
    description:
      "Writing Python tools that automate lookups and repetitive steps so the investigation can focus on analysis.",
  },
  {
    title: "Defensive security",
    description:
      "Recon, website fingerprinting, DNS and SSL analysis, and exploring how systems are exposed on the internet.",
  },
  {
    title: "Software development",
    description:
      "Python and Lua applications, command-line tools, scripting and well-organized, modular project structure.",
  },
  {
    title: "Linux",
    description:
      "Daily driver for development and investigation: command line, environments and everyday tooling.",
  },
];

export const projects: Project[] = [
  {
    name: "Bopping",
    category: "OSINT · Network intelligence",
    description:
      "A command-line OSINT and network intelligence panel written in Python. It brings dozens of investigation and recon modules together in one place, with logging and JSON export of results.",
    highlights: [
      "Username search across 40+ platforms, run concurrently",
      "Email, phone number, IP geolocation and WHOIS lookups",
      "Website fingerprinting: headers, tech stack, SSL and DNS",
      "Concurrent port scanner and basic web vulnerability checks",
      "Modular architecture with a central HTTP client and retries",
    ],
    technologies: ["Python", "OSINT", "Networking", "CLI"],
    github: repo("bopping"),
    featured: true,
  },
  {
    name: "Port Scanner",
    category: "Network recon",
    description:
      "An interactive TCP port scanner written in Lua. It opens connections in non-blocking batches, identifies common services and can save the results to a file.",
    highlights: [
      "Batched, non-blocking connections with socket.select",
      "Service identification for common ports (SSH, HTTP, SMB, RDP, databases...)",
      "Quick scan and custom scan modes, with results exported to .txt",
    ],
    technologies: ["Lua", "LuaSocket", "Networking", "CLI"],
    github: repo("PortScanner-Lua"),
  },
  {
    name: "Password Generator",
    category: "Security utility",
    description:
      "A secure password generator using Python's cryptographic secrets module, with configurable character sets and a strength meter.",
    technologies: ["Python", "secrets"],
    github: repo("GeradorDeSenhas"),
  },
];

export const stack = {
  "Investigation": ["OSINT", "Recon", "WHOIS / DNS", "IP & domain analysis"],
  "Languages": ["Python", "Lua", "JavaScript", "HTML", "CSS"],
  "Tools": ["Linux", "Git", "GitHub", "VS Code"],
};

export const contact = {
  github: `https://github.com/${GITHUB_USER}`,
  githubUser: GITHUB_USER,
  email: "siregi@proton.me",
};
