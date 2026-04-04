import React from 'react'
import MobileBottomNav from '@/components/layout/MobileBottomNav'

const MainLayout = ({children}) => {
  return (
    <div className='flex min-h-screen'>
      <main className='flex-1 w-full pt-[72px] pb-20 lg:pb-0'>
        <div className='mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8'>{children}</div>
      </main>
      <MobileBottomNav />
    </div>
  )
}

export default MainLayout;