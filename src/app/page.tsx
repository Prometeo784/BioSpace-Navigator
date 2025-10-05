"use client";

import { useState } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/sidebar';
import { AppHeader } from '@/components/layout/header';
import { DashboardView } from '@/components/dashboard/dashboard-view';
import { MolecularInteractionView } from '@/components/molecular-interaction/molecular-interaction-view';
import { KnowledgeBaseView } from '@/components/knowledge-base/knowledge-base-view';
import { GraphExplorerView } from '@/components/graph-explorer/graph-explorer-view';
import MissionStatusCard from '@/components/dashboard/mission-status-card';
import { MissionSimulationView } from '@/components/mission-simulation/mission-simulation-view';

export type View = 'dashboard' | 'interactions' | 'knowledge' | 'graph' | 'mission' | 'simulation';

export default function Home() {
  const [activeView, setActiveView] = useState<View>('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'interactions':
        return <MolecularInteractionView />;
      case 'knowledge':
        return <KnowledgeBaseView />;
      case 'graph':
        return <GraphExplorerView />;
      case 'mission':
        return <div className="max-w-4xl mx-auto"><MissionStatusCard /></div>;
      case 'simulation':
        return <MissionSimulationView />;
      case 'dashboard':
      default:
        return <DashboardView setActiveView={setActiveView} />;
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar setActiveView={setActiveView} activeView={activeView} />
      <SidebarInset>
        <AppHeader />
        <main className="p-4 sm:p-6 lg:p-8">
          {renderView()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
