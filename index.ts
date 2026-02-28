/**
 * 1.This is already a skill that can be invoked by the Agent.
 */
import { execa } from "execa";

interface WebsiteAuditInput {
    url: string;
}

interface WebsiteAuditOutput {
    score: number;
    raw: any;
}

export async function websiteAuditSkill(
    input: WebsiteAuditInput
): Promise<WebsiteAuditOutput> {
    const { stdout } = await execa("npx", [
        "lighthouse",
        input.url,
        "--output=json",
    ]);

    const parsed = JSON.parse(stdout);

    return {
        score: parsed.categories.performance.score,
        raw: parsed,
    };
}