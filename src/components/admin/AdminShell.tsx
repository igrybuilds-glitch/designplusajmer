import type { ReactNode } from 'react';
import { AdminAuthProvider } from '../../context/AdminAuthContext';
import { AdminProtectedRoute } from './AdminProtectedRoute';
import { AdminLayout } from './AdminLayout';

// PERF/SECURITY (2026-12-21): this shell is lazy-loaded from App.tsx so the
// admin CMS + Firebase admin auth code (the ~991KB admin-panel chunk) is
// only downloaded on /admin routes. Previously AdminAuthProvider,
// AdminProtectedRoute and AdminLayout were statically imported in App.tsx,
// which made Vite modulepreload admin-panel on every public page.
export function AdminShell() {
  return (
    <AdminAuthProvider>
      <AdminProtectedRoute>
        <AdminLayout />
      </AdminProtectedRoute>
    </AdminAuthProvider>
  );
}

export function AdminLoginShell({ children }: { children: ReactNode }) {
  return <AdminAuthProvider>{children}</AdminAuthProvider>;
}
