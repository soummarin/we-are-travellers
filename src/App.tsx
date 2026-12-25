import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { CartProvider } from "@/components/CartProvider";
import { SearchProvider } from "@/components/SearchProvider";
import LoadingIndicator from "@/components/LoadingIndicator";
import Index from "./pages/Index";

const Destinations = lazy(() => import("./pages/Destinations"));
const ContinentPage = lazy(() => import("./pages/ContinentPage"));
const CountryPage = lazy(() => import("./pages/CountryPage"));
const ArticlePage = lazy(() => import("./pages/ArticlePage"));
const RoutesPage = lazy(() => import("./pages/Routes"));
const RouteDetailPage = lazy(() => import("./pages/RouteDetailPage"));
const Shop = lazy(() => import("./pages/Shop"));
const Cart = lazy(() => import("./pages/Cart"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <MotionConfig reducedMotion="user">
    <Sonner />
    <BrowserRouter>
      <CartProvider>
        <SearchProvider>
          <Suspense fallback={<LoadingIndicator />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:continent" element={<ContinentPage />} />
              <Route path="/destinations/:continent/:country" element={<CountryPage />} />
              <Route path="/article/:articleId" element={<ArticlePage />} />
              <Route path="/routes" element={<RoutesPage />} />
              <Route path="/routes/:routeId" element={<RouteDetailPage />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/shop/:productId" element={<ProductDetailPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </SearchProvider>
      </CartProvider>
    </BrowserRouter>
  </MotionConfig>
);

export default App;
