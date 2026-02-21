"use server";

import { notion } from "@/lib/notion";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";

/**
 * Retrieves the current count from Notion securely on the server,
 * increments it by 1, and updates the Notion page.
 */
export async function incrementRipCount(pageId: string): Promise<number> {
    // 1. Retrieve the page first to get current count securely
    const page = (await notion.pages.retrieve({
        page_id: pageId,
    })) as PageObjectResponse;

    const gullerProp = page.properties.Guller;
    const currentCount =
        gullerProp?.type === "number" ? gullerProp.number ?? 0 : 0;

    const nextCount = currentCount + 1;

    // 2. Update with the new count
    await notion.pages.update({
        page_id: pageId,
        properties: {
            Guller: {
                number: nextCount,
            },
        },
    });

    return nextCount;
}
