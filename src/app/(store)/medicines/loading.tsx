import { Container } from "@/components/ui/container";
import { ProductGridSkeleton } from "@/components/shop/product-grid";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <Container className="py-10 sm:py-14">
      <Skeleton className="mb-3 h-4 w-24" /><Skeleton className="mb-10 h-12 w-80 max-w-full" />
      <div className="grid gap-8 lg:grid-cols-[250px_1fr]"><Skeleton className="hidden h-96 lg:block" /><ProductGridSkeleton /></div>
    </Container>
  );
}
