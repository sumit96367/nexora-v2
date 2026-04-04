import React from 'react'
import MobileBottomNav from '@/components/layout/MobileBottomNav'

const MainLayout = ({children}) => {
  return (
    <div className='flex min-h-screen'>
      <main className='flex-1 w-full pt-[72px] pb-16 md:pb-0'>
        <div className='container w-full mx-auto p-4 sm:p-6 lg:p-8 pt-8'>{children}</div>
      </main>
      <MobileBottomNav />
    </div>
  )
}

export default MainLayout;
