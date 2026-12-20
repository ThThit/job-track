import { cacheLife } from "next/cache";

// With cacheComponents enabled, reading the current time during prerender is an error
// unless it happens inside a cache. The year is cached and refreshed daily, so the
// page stays static.
export default async function CurrentYear() {
    "use cache";
    cacheLife("days");
    return <>{new Date().getFullYear()}</>;
}
