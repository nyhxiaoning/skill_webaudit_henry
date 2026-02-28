interface WebsiteAuditInput {
    url: string;
}
interface WebsiteAuditOutput {
    score: number;
    raw: any;
}
export declare function websiteAuditSkill(input: WebsiteAuditInput): Promise<WebsiteAuditOutput>;
export {};
