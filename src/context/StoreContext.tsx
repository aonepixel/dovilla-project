"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { Language, PRODUCTS, Product } from "@/data/dovilla";
import { CartItem } from "@/components/CartDrawer";

export type BrandTheme = "atelier" | "laderach";

interface StoreContextValue {
  lang: Language;
  toggleLang: () => void;
  isDark: boolean;
  toggleDark: () => void;
  brandTheme: BrandTheme;
  setBrandTheme: (theme: BrandTheme) => void;
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  activeProduct: Product | null;
  setActiveProduct: (product: Product | null) => void;
  addToCart: (product: Product, variantName?: string) => void;
  addCustomSample: (brandName: string, foilLabel: string, priceKwd: number) => void;
  updateQty: (id: string, variant: string, delta: number) => void;
  removeItem: (id: string, variant: string) => void;
  clearCart: () => void;
  toastMessage: string | null;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const [isDark, setIsDark] = useState(false);
  const [brandTheme, setBrandTheme] = useState<BrandTheme>("atelier");
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: PRODUCTS[0].id,
      name: PRODUCTS[0].name,
      variant: PRODUCTS[0].variants[0].en,
      priceKwd: PRODUCTS[0].priceKwd,
      image: PRODUCTS[0].image,
      quantity: 1,
    },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.setAttribute("data-brand-theme", brandTheme);
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.lang = lang;
  }, [isDark, brandTheme, lang]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const addToCart = (product: Product, variantName?: string) => {
    const variant = variantName ?? product.variants[0][lang];
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.variant === variant
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.variant === variant
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          variant,
          priceKwd: product.priceKwd,
          image: product.image,
          quantity: 1,
        },
      ];
    });
    showToast(
      lang === "en"
        ? `Added ${product.name.en} to cart`
        : `تمت إضافة ${product.name.ar} إلى السلة`
    );
  };

  const addCustomSample = (
    brandName: string,
    foilLabel: string,
    priceKwd: number
  ) => {
    const customId = `custom-${brandName.toLowerCase().replace(/\s+/g, "-")}`;
    const variant = `${brandName} · ${foilLabel}`;
    setCart((prev) => [
      ...prev,
      {
        id: customId,
        name: {
          en: "Custom Branded Swiss Batch",
          ar: "باقة شوكولاتة بشعارك الخاص",
        },
        variant,
        priceKwd,
        image: "/images/product-custom-bars.jpg",
        quantity: 1,
      },
    ]);
    setCartOpen(true);
  };

  const updateQty = (id: string, variant: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string, variant: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.variant === variant))
    );
  };

  return (
    <StoreContext.Provider
      value={{
        lang,
        toggleLang: () => setLang((prev) => (prev === "en" ? "ar" : "en")),
        isDark,
        toggleDark: () => setIsDark((prev) => !prev),
        brandTheme,
        setBrandTheme,
        cart,
        cartOpen,
        setCartOpen,
        activeProduct,
        setActiveProduct,
        addToCart,
        addCustomSample,
        updateQty,
        removeItem,
        clearCart: () => setCart([]),
        toastMessage,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
