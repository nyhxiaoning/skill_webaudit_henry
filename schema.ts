/**
 * Assume you are using MCP / LangGraph / Custom Agent.
 */
export const WebsiteAuditSkillDef = {
    name: "website_audit",
    description: "Audit website performance using Lighthouse CLI",
    parameters: {
        type: "object",
        properties: {
            url: { type: "string" },
        },
        required: ["url"],
    },
};