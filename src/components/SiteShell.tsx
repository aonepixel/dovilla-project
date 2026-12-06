"use client";

import { ReactNode } from "react";
import { useStore } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductModal } from "@/components/ProductModal";

export function SiteShell({ children }: { children: ReactNode }) {
  const {
    lang,
    toggleLang,
    isDark,
    toggleDark,
    brandTheme,
    setBrandTheme,
    cart,
    cartOpen,
    setCartOpen,
    activeProduct,
    setActiveProduct,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    toastMessage,
  } = useStore();

  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar
        lang={lang}
        onToggleLang={toggleLang}
        isDark={isDark}
        onToggleTheme={toggleDark}
        brandTheme={brandTheme}
        onChangeBrandTheme={setBrandTheme}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">{children}</main>

      <Footer lang={lang} />

      {toastMessage && (
        <div className="fixed bottom-5 start-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background shadow-lg">
          {toastMessage}
        </div>
      )}

      <ProductModal
        product={activeProduct}
        lang={lang}
        onClose={() => setActiveProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={clearCart}
        lang={lang}
      />
    </div>
  );
}
