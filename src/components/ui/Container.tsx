import type { ElementType, ReactNode } from 'react'

interface ContainerProps {
  as?: ElementType
  className?: string
  children: ReactNode
}

export function Container({ as: Tag = 'div', className = '', children }: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full max-w-container px-5 min-[820px]:px-10 ${className}`}>
      {children}
    </Tag>
  )
}
