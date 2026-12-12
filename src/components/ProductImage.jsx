import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function ProductImage({ src, alt, className = '' }) {
  const [state, setState] = useState('loading')
  return (
    <div className={`relative aspect-square overflow-hidden bg-pista-50 dark:bg-white/5 ${className}`}>
      {state === 'loading' && <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-pista-100 via-pista-50 to-pista-100" />}
      {state === 'error' ? (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center text-pista-700">
          <ImageOff size={28} />
          <span className="line-clamp-2 text-xs font-medium">{alt}</span>
        </div>
      ) : (
        <img src={src} alt={alt} loading="lazy" onLoad={() => setState('ok')} onError={() => setState('error')}
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`} />
      )}
    </div>
  )
}
