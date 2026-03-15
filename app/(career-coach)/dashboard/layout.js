import React, { Suspense } from 'react';
import BarLoader from 'react-spinners/BarLoader';

const Layout = ({children}) => {
  return (
    <div className='w-full'>
      <Suspense fallback={<BarLoader className="mt-4" width={"100%"} color="#C9A84C" />}>
        { children }
      </Suspense>
    </div>
  )
}

export default Layout;