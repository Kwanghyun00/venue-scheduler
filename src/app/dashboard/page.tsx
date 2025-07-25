'use client';

import { useAuth } from '@/context/AuthContext';
import dynamic from 'next/dynamic';

// A simple loading component
const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);

// Dynamically import dashboards to avoid hydration issues with client components
const DynamicOrganizerDashboard = dynamic(() => import('@/components/OrganizerDashboard'), {
  loading: () => <LoadingSpinner />,
});

const DynamicManagerDashboard = dynamic(() => import('@/components/ManagerDashboard'), {
  loading: () => <LoadingSpinner />,
});


export default function DashboardPage() {
  const { currentViewRole } = useAuth();

  return (
    <div>
      {currentViewRole === 'organizer' ? <DynamicOrganizerDashboard /> : <DynamicManagerDashboard />}
    </div>
  );
}

