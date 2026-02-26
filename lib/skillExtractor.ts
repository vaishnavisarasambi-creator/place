export interface SkillCategories {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloudDevOps: string[];
  testing: string[];
}

export interface ExtractedSkills {
  categories: SkillCategories;
  allSkills: string[];
  categoriesPresent: string[];
}

const SKILL_KEYWORDS: Record<keyof SkillCategories, string[]> = {
  coreCS: ["DSA", "OOP", "DBMS", "OS", "Networks", "Operating System", "Database", "Data Structure", "Algorithm"],
  languages: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++", "C#", "Go", "Golang", "Rust", "PHP", "Ruby", "Swift", "Kotlin"],
  web: ["React", "Next.js", "Node.js", "Express", "REST", "GraphQL", "Angular", "Vue", "HTML", "CSS", "Bootstrap", "Tailwind", "Django", "Flask", "Spring"],
  data: ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis", "Elasticsearch", "DynamoDB", "Cassandra", "Oracle", "Firebase", "SQLite"],
  cloudDevOps: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux", "Jenkins", "GitHub Actions", "Terraform", "Ansible", "Nginx", "Apache"],
  testing: ["Selenium", "Cypress", "Playwright", "JUnit", "PyTest", "Jest", "Mocha", "Chai", "Cucumber", "TestNG", "Postman", "SoapUI"],
};

export function extractSkills(jdText: string): ExtractedSkills {
  const text = jdText.toLowerCase();
  const categories: SkillCategories = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloudDevOps: [],
    testing: [],
  };
  const categoriesPresent: string[] = [];

  (Object.keys(SKILL_KEYWORDS) as Array<keyof SkillCategories>).forEach((category) => {
    const found: string[] = [];
    SKILL_KEYWORDS[category].forEach((skill) => {
      const skillLower = skill.toLowerCase();
      // Handle special cases like C++ and C#
      const searchPattern = skillLower === "c" 
        ? /\bc\b/ 
        : skillLower === "c++" 
        ? /c\+\+/ 
        : skillLower === "c#" 
        ? /c#/ 
        : new RegExp(`\\b${skillLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
      
      if (searchPattern.test(text)) {
        found.push(skill);
      }
    });
    categories[category] = found;
    if (found.length > 0) {
      categoriesPresent.push(category);
    }
  });

  const allSkills = Object.values(categories).flat();

  return {
    categories,
    allSkills,
    categoriesPresent,
  };
}

export function getCategoryLabel(category: keyof SkillCategories): string {
  const labels: Record<keyof SkillCategories, string> = {
    coreCS: "Core CS",
    languages: "Languages",
    web: "Web Development",
    data: "Data & Databases",
    cloudDevOps: "Cloud & DevOps",
    testing: "Testing",
  };
  return labels[category];
}
