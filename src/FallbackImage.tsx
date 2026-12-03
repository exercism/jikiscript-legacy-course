import React from 'react'

// A few projects have no icon in the website-icons repo. They get a generic
// bootcamp icon instead of a broken image.
export function FallbackImage(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      {...props}
      onError={(event) => {
        const img = event.currentTarget
        img.onerror = null
        img.src = './images/icons/bootcamp-projects.svg'
        img.style.opacity = '0.4'
        img.style.padding = '16px'
      }}
    />
  )
}
