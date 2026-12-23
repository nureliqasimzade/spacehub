"use server";

import { updateTag } from "next/cache";

export async function refreshMissionCache() {
    updateTag("missions");
}
