'use client'

import { useEffect, useState } from 'react'
import { useApp } from '@/context/AppContext'

export default function DemoArrow() {
  const { isDemoMode, setDemoMode, chatState, openChat } = useApp()
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isDemoMode && !chatState.isOpen) {
      // Small delay to show the arrow after page load
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 500)
      return () => clearTimeout(timer)
    } else {
      setIsVisible(false)
    }
  }, [isDemoMode, chatState.isOpen])

  // Hide arrow when chat opens
  useEffect(() => {
    if (chatState.isOpen && isDemoMode) {
      setDemoMode(false)
    }
  }, [chatState.isOpen, isDemoMode, setDemoMode])

  if (!isVisible) return null

  const handleClick = () => {
    openChat()
    setDemoMode(false)
  }

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-40 animate-fadeIn backdrop-blur-sm"
        onClick={handleClick}
      />

      {/* Demo tooltip */}
      <div className="fixed bottom-28 right-4 z-50 animate-bounceIn">
        {/* Tooltip Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-5 max-w-[280px] border-2 border-primary-500/20">
          {/* Icon */}
          <div className="mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-blue-100 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
          </div>
          
          <h3 className="font-bold text-gray-900 text-lg mb-2">
            Testez l&apos;assistant !
          </h3>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">
            Cliquez sur le bouton ci-dessous pour discuter avec notre chatbot.
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center text-primary-600 text-sm font-medium">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></span>
              <span>En ligne 24/7</span>
            </div>
            <button 
              onClick={() => setDemoMode(false)}
              className="text-xs text-gray-400 hover:text-gray-600 underline"
            >
              Fermer
            </button>
          </div>
        </div>

        {/* Arrow pointing to chat button */}
        <div className="flex justify-end pr-5 -mt-1">
          <svg 
            className="w-6 h-6 text-primary-500 animate-bounce"
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M7 10l5 5 5-5H7z"/>
          </svg>
        </div>
      </div>

      {/* Pulsing rings around chat button */}
      <div className="fixed bottom-6 right-6 z-[41] pointer-events-none">
        <div className="w-14 h-14 rounded-full animate-ping-slow bg-primary-400/60" />
      </div>
      <div className="fixed bottom-[18px] right-[18px] z-[41] pointer-events-none">
        <div className="rounded-full border-4 border-primary-400/80 animate-pulse-ring" style={{ width: '68px', height: '68px' }} />
      </div>
      <div className="fixed bottom-[14px] right-[14px] z-[41] pointer-events-none">
        <div className="rounded-full border-2 border-white/60 animate-pulse" style={{ width: '76px', height: '76px' }} />
      </div>
    </>
  )
}
