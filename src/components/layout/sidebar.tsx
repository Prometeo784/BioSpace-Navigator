/**
 * @fileOverview The main sidebar component for application navigation.
 * This component provides links to the different views of the BioSpace Navigator.
 *
 * @module components/layout/sidebar
 *
 * @component AppSidebar
 * @description Renders the main navigation sidebar with menu items for each application view.
 *
 * @prop {function(View): void} setActiveView - Callback to set the active view in the parent component.
 * @prop {View} activeView - The currently active view.
 *
 * @returns {React.ReactElement} The rendered application sidebar.
 */

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { Logo } from "@/components/icons/logo"
import { Atom, BrainCircuit, LayoutDashboard, Satellite, Share2, Settings, LogOut, TestTubeDiagonal } from "lucide-react"
import type { View } from "@/app/page";

/**
 * @typedef {object} AppSidebarProps
 * @property {function(View): void} setActiveView - Function to update the active view.
 * @property {View} activeView - The current active view.
 */
type AppSidebarProps = {
    setActiveView: (view: View) => void;
    activeView: View;
};

/**
 * The main sidebar navigation component.
 * @param {AppSidebarProps} props - The props for the component.
 * @returns {React.ReactElement} The rendered sidebar.
 */
export function AppSidebar({ setActiveView, activeView }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2">
          <Logo className="w-8 h-8 text-primary" />
          <h2 className="text-lg font-semibold tracking-tight font-headline">BioSpace Nav</h2>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setActiveView('dashboard')}
              isActive={activeView === 'dashboard'}
              tooltip="Dashboard"
            >
              <LayoutDashboard />
              <span>Dashboard</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setActiveView('interactions')}
              isActive={activeView === 'interactions'}
              tooltip="Molecular Interactions"
            >
              <Atom />
              <span>Interactions</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setActiveView('knowledge')}
              isActive={activeView === 'knowledge'}
              tooltip="Knowledge Base"
            >
              <BrainCircuit />
              <span>Knowledge Base</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setActiveView('graph')}
              isActive={activeView === 'graph'}
              tooltip="Graph Explorer"
            >
              <Share2 />
              <span>Graph Explorer</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setActiveView('mission')}
              isActive={activeView === 'mission'}
              tooltip="Mission Status"
            >
              <Satellite />
              <span>Mission Status</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setActiveView('simulation')}
              isActive={activeView === 'simulation'}
              tooltip="Mission Simulation"
            >
              <TestTubeDiagonal />
              <span>Simulation</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 border-t mt-auto">
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Log Out">
                    <LogOut />
                    <span>Log Out</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
