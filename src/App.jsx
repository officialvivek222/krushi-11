import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { seedDatabaseIfEmpty } from './db/database';
import { useAppStore } from './store/useAppStore';
import DesktopShell from './components/layout/DesktopShell';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewBill from './pages/NewBill';
import BillPreview from './pages/BillPreview';
import ItemsManagement from './pages/ItemsManagement';
import AddEditItem from './pages/AddEditItem';
import BatchStockDetails from './pages/BatchStockDetails';
import PurchaseEntry from './pages/PurchaseEntry';
import StockOverview from './pages/StockOverview';
import CustomersSuppliers from './pages/CustomersSuppliers';
import CustomerProfile from './pages/CustomerProfile';
import Payments from './pages/Payments';
import PartyLedger from './pages/PartyLedger';
import WhatsAppSharing from './pages/WhatsAppSharing';
import SathiManagement from './pages/SathiManagement';
import SathiHelper from './pages/SathiHelper';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

function ProtectedRoute({ children }) {
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    seedDatabaseIfEmpty().finally(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen bg-[#F3F8F4] flex items-center justify-center text-sm font-semibold text-[#1B5E32]">
        Loading Nisarg Agro — Krushi Seva Kendra...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DesktopShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="new-bill" element={<NewBill />} />
          <Route path="bill-preview/:id?" element={<BillPreview />} />
          <Route path="whatsapp-share/:id?" element={<WhatsAppSharing />} />
          <Route path="items" element={<ItemsManagement />} />
          <Route path="items/new" element={<AddEditItem />} />
          <Route path="items/edit/:id" element={<AddEditItem />} />
          <Route path="batches/:id" element={<BatchStockDetails />} />
          <Route path="purchase" element={<PurchaseEntry />} />
          <Route path="stock" element={<StockOverview />} />
          <Route path="parties" element={<CustomersSuppliers />} />
          <Route path="customers/:id" element={<CustomerProfile />} />
          <Route path="payments" element={<Payments />} />
          <Route path="ledger" element={<PartyLedger />} />
          <Route path="reports" element={<Reports />} />
          <Route path="sathi" element={<SathiManagement />} />
          <Route path="sathi/helper" element={<SathiHelper />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
