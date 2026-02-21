import { Client } from "@notionhq/client";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";

export const notion = new Client({
    auth: process.env.NOTION_KEY,
});




// ---- Public types ----

export type Casualty = {
    id: string;      // Notion page ID
    killer: string;  // properties.Killer (title)
    cooked: string;  // properties.Cooked (rich_text)
    reason: string;  // properties.Reason (rich_text)
    guller: number;  // properties.Guller (number)
    date: string;    // properties.Date (date)
};

// ---- API ----

export async function getCasualties(): Promise<Casualty[]> {
    const databaseId = process.env.NOTION_DATABASE_ID;
    if (!databaseId) {
        console.warn("NOTION_DATABASE_ID is not set — returning empty list.");
        return [];
    }

    const response = await notion.databases.query({
        database_id: databaseId,
        sorts: [
            {
                property: "Date",
                direction: "descending",
            },
        ],
    });

    return (response.results as PageObjectResponse[]).map((page) => {
        const p = page.properties;
        return {
            id: page.id,
            killer:
                p.Killer?.type === "title"
                    ? (p.Killer.title[0]?.plain_text ?? "")
                    : "",
            cooked:
                p.Cooked?.type === "rich_text"
                    ? (p.Cooked.rich_text[0]?.plain_text ?? "")
                    : "",
            reason:
                p.Reason?.type === "rich_text"
                    ? (p.Reason.rich_text[0]?.plain_text ?? "")
                    : "",
            guller:
                p.Guller?.type === "number" ? (p.Guller.number ?? 0) : 0,
            date:
                p.Date?.type === "date" ? (p.Date.date?.start ?? "") : "",
        };
    });
}
