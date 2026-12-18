import React from 'react'

interface AddLayoutProps {
    children : React.ReactNode;
}

const AddLayout = ({children}: AddLayoutProps) => {
  return (
    <main>
        {children}
    </main>
  )
}

export default AddLayout
