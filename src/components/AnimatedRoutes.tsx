import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Index from '@/pages/Index';
import ProductColvo from '@/pages/ProductColvo';
import ProductStudiosky from '@/pages/ProductStudiosky';
import Blog from '@/pages/Blog';
import Careers from '@/pages/Careers';
import NotFound from '@/pages/NotFound';
import AdminLogin from '@/pages/AdminLogin';
import AdminDashboard from '@/pages/AdminDashboard';
import PageTransition from './PageTransition';

export default function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Index />
            </PageTransition>
          }
        />
        <Route
          path="/products/colvo"
          element={
            <PageTransition>
              <ProductColvo />
            </PageTransition>
          }
        />
        <Route
          path="/products/studisky"
          element={
            <PageTransition>
              <ProductStudiosky />
            </PageTransition>
          }
        />
        <Route
          path="/blog"
          element={
            <PageTransition>
              <Blog />
            </PageTransition>
          }
        />
        <Route
          path="/careers"
          element={
            <PageTransition>
              <Careers />
            </PageTransition>
          }
        />
        {/* Hidden Admin Routes */}
        <Route path="/akashtech-admin-login" element={<AdminLogin />} />
        <Route path="/akashtech-admin-panel/*" element={<AdminDashboard />} />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFound />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}
