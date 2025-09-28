'use client'

import React, { ReactNode } from 'react'

interface ClientWrapperProps {
  children: ReactNode
}

export const ClientWrapper: React.FC<ClientWrapperProps> = ({ children }) => {
  return <>{children}</>
} 