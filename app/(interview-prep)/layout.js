import React from 'react'
import { AppSidebar } from '@/components/app-sidebar'

const MainLayout = ({children}) => {
  return (
    <div className='flex min-h-screen'>
      {/* Sidebar added to all interview-prep routes */}
      <AppSidebar />
      <main className='flex-1 md:ml-[240px] pt-[72px] pb-16 md:pb-0'>
        <div className='container mx-auto p-4 sm:p-6 lg:p-8 pt-8'>{children}</div>
      </main>
    </div>
  )
}

export default MainLayout;
