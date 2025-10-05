"use client";

/**
 * @fileOverview The main entry point and layout for the BioSpace Navigator application.
 * This component manages the active view and renders the appropriate content based on user navigation.
 *
 * @module app/page
 *
 * @component Home
 * @description The root component of the application that orchestrates the overall layout,
 * including the sidebar, header, and main content area. It maintains the state for the
 * currently active view.
 *
 * @prop {void} - This component does not accept any props.
 *
 * @returns {React.ReactElement} The main application interface.
 */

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

/**
 * @typedef {'dashboard' | 'interactions' | 'knowledge' | 'graph' | 'mission' | 'simulation'} View
 * Represents the possible views that can be displayed in the main content area.
 */
export type View = 'dashboard' | 'interactions' | 'knowledge' | 'graph' | 'mission' | 'simulation';

/**
 * The main component for the application's home page.
 * It manages the state of the active view and renders the corresponding component.
 * @returns {React.ReactElement} The rendered home page.
 */
export default function Home() {
  const [activeView, setActiveView] = useState<View>('dashboard');

  /**
   * Renders the component corresponding to the currently active view.
   * @returns {React.ReactElement} The component for the active view.
   */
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
        <main className="p-4 sm:p-6 lg:p-8 bg-background">
          {renderView()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
