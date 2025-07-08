import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'TechStore',
    short_name: 'TechStore',
    description: 'Tienda de hardware',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    icons: [
      {
        src: '/exampleProducts/chair.jpg', //Sobre carpeta public
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/exampleProducts/chair.jpg', //Sobre carpeta public
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}