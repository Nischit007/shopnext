import { Skeleton } from "@/components/ui/skeleton";
// Shown instantly while a product page is rendering (wraps page in Suspense).
export default function Loading() {
    return (
        <div className="grid gap-10 md:grid-cols-2">
            <Skeleton className="aspect-square w-full rounded-2xl" />
            <div className="space-y-6">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-24 w-full" />
            </div>
        </div>
    );
}