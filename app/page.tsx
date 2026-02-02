'use client';

import SidebarHeader from './components/layout/SidebarHeader';
import SearchBar from './components/ui/SearchBar';
import ChatList from './components/layout/ChatList';
import SidebarFooter from './components/layout/SidebarFooter';
import WelcomeScreen from './components/layout/WelcomeScreen';

export default function HomePage() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark font-display">
      {/* Left Sidebar */}
      <aside className="flex w-80 flex-col border-r border-slate-200 dark:border-border-dark bg-white dark:bg-sidebar-dark shrink-0 transition-colors duration-300">
        <SidebarHeader />
        <SearchBar />
        <ChatList />
        <SidebarFooter />
      </aside>

      {/* Main Content Area */}
      <WelcomeScreen />
    </div>
  );
}
