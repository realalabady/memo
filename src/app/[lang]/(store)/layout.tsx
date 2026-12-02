import { Suspense } from "react";
import { CartDrawer } from "@/components/store/cart-drawer";
import { StoreFooter } from "@/components/store/footer";
import { StoreNav } from "@/components/store/nav";
import { getStorefront } from "@/lib/server/catalog";
import { WishlistSync } from "@/lib/store/wishlist";

export default async function StoreLayout({ children }: LayoutProps<"/[lang]">) {
  const { contact } = await getStorefront();
  return (
    <>
      {/* The nav reads usePathname(), which is request data on dynamic routes */}
      <Suspense>
        <StoreNav />
      </Suspense>
      <main className="flex-1">{children}</main>
      <StoreFooter contact={contact} />
      <CartDrawer />
      <WishlistSync />
    </>
  );
}
