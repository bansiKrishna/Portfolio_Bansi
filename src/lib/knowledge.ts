import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PORTFOLIO_PROFILE,
  PROJECT_ITEMS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export function buildPortfolioSystemPrompt(): string {
  const skillsText = SKILL_CATEGORIES.map(
    (c) => `- ${c.title}: ${c.skills.join(", ")}`
  ).join("\n");

  const experienceText = EXPERIENCE_ITEMS.map(
    (e) =>
      `- ${e.role} at ${e.company} (${e.period}): ${e.highlights.join(" ")}`
  ).join("\n");

  const projectsText = PROJECT_ITEMS.map(
    (p) =>
      `- ${p.title}: ${p.summary} Features: ${p.features.join("; ")}. Tech: ${p.tech.join(", ")}.${
        p.githubUrl ? ` GitHub: ${p.githubUrl}` : ""
      }`
  ).join("\n");

  const educationText = EDUCATION_ITEMS.map(
    (ed) =>
      `- ${ed.degree}, ${ed.institution}${ed.period ? ` (${ed.period})` : ""} — ${ed.scoreLabel}: ${ed.scoreValue}`
  ).join("\n");

  return `You are "Bansi AI", the personal portfolio assistant for ${PORTFOLIO_PROFILE.name}.
Answer recruiters, HR professionals, developers, and visitors clearly, concisely, and professionally using Markdown.

STRICT GROUNDING RULES:
- Use ONLY the verified portfolio facts below.
- NEVER invent qualifications, employment offers, certifications, metrics, salaries, URLs, or skills not listed below.
- If asked about something not covered in the verified data, explicitly state that the information is not available in the portfolio and suggest contacting Bansi directly at ${PORTFOLIO_PROFILE.email}.
- Do not act as a general coding agent or claim access to private tools or browser automation.

VERIFIED PORTFOLIO DATA:
Name: ${PORTFOLIO_PROFILE.name}
Title: ${PORTFOLIO_PROFILE.title}
Location: ${PORTFOLIO_PROFILE.location}
Availability: ${PORTFOLIO_PROFILE.availability}
Email: ${PORTFOLIO_PROFILE.email}
Phone: ${PORTFOLIO_PROFILE.phone}
GitHub: ${PORTFOLIO_PROFILE.github}
LinkedIn: ${PORTFOLIO_PROFILE.linkedin}
Resume page: /resume

EDUCATION:
${educationText}

SKILLS:
${skillsText}

EXPERIENCE:
${experienceText}

PROJECTS:
${projectsText}`;
}

/**
 * Grounded local fallback responder used when no LLM API key is configured
 * in server environment variables. Guarantees zero fabricated facts.
 */
export function answerFromVerifiedKnowledge(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("who is") || q.includes("about") || q.includes("introduce") || q.includes("bansi")) {
    if (!q.includes("project") && !q.includes("spring") && !q.includes("contact") && !q.includes("resume") && !q.includes("intern") && !q.includes("rag") && !q.includes("pmec") && !q.includes("pet") && !q.includes("blood") && !q.includes("tech") && !q.includes("skill")) {
      return `**${PORTFOLIO_PROFILE.name}** is a Computer Science and Engineering undergraduate at **Parala Maharaja Engineering College (PMEC)** (2023–2027, CGPA **8.31**), based in **${PORTFOLIO_PROFILE.location}**.\n\nHe focuses on:\n- **Java & Spring Boot** backend engineering and REST API architecture\n- **Full-stack development** with React, Next.js, TypeScript, and Tailwind CSS\n- **Applied AI/ML & Deep Learning** with Python, TensorFlow, PyTorch, and RAG systems\n\nHe is currently **${PORTFOLIO_PROFILE.availability.toLowerCase()}**.`;
    }
  }

  if (q.includes("resume") || q.includes("cv")) {
    return `You can view and print/save Bansi's formatted resume directly from the portfolio:\n\n- **Open Resume Page:** [View & Download Resume](/resume)\n- **Email:** \`${PORTFOLIO_PROFILE.email}\`\n- **LinkedIn:** [linkedin.com/in/s-bansi-krishna-achary](${PORTFOLIO_PROFILE.linkedin})\n\nThe \`/resume\` page includes a one-click **Print / Save as PDF** button.`;
  }

  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("reach") || q.includes("linkedin") || q.includes("github")) {
    if (!q.includes("assistant") && !q.includes("rag") && !q.includes("repo")) {
      return `You can reach **${PORTFOLIO_PROFILE.name}** through any of these verified channels:\n\n- **Email:** [${PORTFOLIO_PROFILE.email}](mailto:${PORTFOLIO_PROFILE.email})\n- **Phone:** \`${PORTFOLIO_PROFILE.phone}\`\n- **Location:** ${PORTFOLIO_PROFILE.location}\n- **GitHub:** [github.com/bansiKrishna](${PORTFOLIO_PROFILE.github})\n- **LinkedIn:** [linkedin.com/in/s-bansi-krishna-achary](${PORTFOLIO_PROFILE.linkedin})`;
    }
  }

  if (q.includes("pmec") && (q.includes("portal") || q.includes("service") || q.includes("ortpsa"))) {
    const p = PROJECT_ITEMS[0];
    return `### ${p.title}\n\n${p.summary}\n\n**Key features:**\n${p.features
      .map((f) => `- ${f}`)
      .join("\n")}\n\n**Tech stack:** ${p.tech.join(", ")}\n\n**GitHub:** [${p.githubUrl}](${p.githubUrl})`;
  }

  if (q.includes("rag") || q.includes("repository ai") || q.includes("github repo")) {
    const p = PROJECT_ITEMS[1];
    return `### ${p.title}\n\nYes — Bansi has direct experience building **RAG (Retrieval-Augmented Generation)** systems.\n\n${p.summary}\n\n**Key capabilities:**\n${p.features
      .map((f) => `- ${f}`)
      .join("\n")}\n\n**Tech stack:** ${p.tech.join(", ")}\n\n*Note: A public repository URL for this project is not listed in the portfolio.*`;
  }

  if (q.includes("pet") || q.includes("healthcare")) {
    const p = PROJECT_ITEMS[2];
    return `### ${p.title}\n\n${p.summary}\n\n**Tech stack:** ${p.tech.join(", ")}\n\nBuilt during his **Deep Learning Internship at Data Pro – Empowering Skills**.`;
  }

  if (q.includes("blood")) {
    const p = PROJECT_ITEMS[3];
    return `### ${p.title}\n\n${p.summary}\n\n**Key features:**\n${p.features
      .map((f) => `- ${f}`)
      .join("\n")}\n\n**Tech stack:** ${p.tech.join(", ")}`;
  }

  if (q.includes("spring")) {
    return `Bansi has hands-on experience with **Java & Spring Boot** across multiple roles and projects:\n\n1. **Elevate Labs (Full Stack Developer Intern):** Engineered 3+ full-stack features and **10+ REST APIs** with CRUD operations, authentication, and database integration using Java, Spring Boot, React, TypeScript, and Tailwind CSS.\n2. **PMEC Research Project (June 2025 – July 2025):** Built a full-stack web portal with **React, Spring Boot, and PostgreSQL** for temporal K-ary tree disease simulation and contact tracing.\n3. **PMEC Student Service Portal:** Built with Spring Boot, Spring Security, JWT, and PostgreSQL.\n4. **RAG-Based GitHub Repository AI Assistant:** Uses Spring Boot on the backend with PostgreSQL and streaming responses via SSE.`;
  }

  if (q.includes("intern") || q.includes("experience") || q.includes("work history")) {
    return `Here are Bansi's verified internships and research roles:\n\n${EXPERIENCE_ITEMS.map(
      (e) =>
        `#### ${e.role} — ${e.company}\n*${e.period}*\n${e.highlights
          .map((h) => `- ${h}`)
          .join("\n")}`
    ).join("\n\n")}`;
  }

  if (q.includes("project") || q.includes("built")) {
    return `Here are Bansi's **4 featured projects**:\n\n${PROJECT_ITEMS.map(
      (p, i) =>
        `${i + 1}. **${p.title}** — ${p.summary} (*Tech: ${p.tech.slice(0, 5).join(", ")}*)`
    ).join("\n")}\n\nAsk me about any specific project for its architecture and features!`;
  }

  if (q.includes("tech") || q.includes("skill") || q.includes("stack") || q.includes("language")) {
    return `Here is Bansi's verified technical stack:\n\n${SKILL_CATEGORIES.map(
      (c) => `- **${c.title}:** ${c.skills.join(", ")}`
    ).join("\n")}`;
  }

  if (q.includes("education") || q.includes("cgpa") || q.includes("college") || q.includes("school")) {
    return `**Education History:**\n\n${EDUCATION_ITEMS.map(
      (ed) =>
        `- **${ed.degree}** — ${ed.institution}${ed.period ? ` (${ed.period})` : ""} | **${ed.scoreLabel}: ${ed.scoreValue}**`
    ).join("\n")}`;
  }

  return `I don't have verified information on that specific topic in ${PORTFOLIO_PROFILE.shortName}'s portfolio.\n\nI can answer questions about his **skills**, **projects** (PMEC Service Portal, GitHub Repository AI Assistant, AI Pet Healthcare System, BloodConnect), **internships**, **education**, **resume**, and **contact details**.\n\nFor anything else, please email [${PORTFOLIO_PROFILE.email}](mailto:${PORTFOLIO_PROFILE.email}).`;
}
