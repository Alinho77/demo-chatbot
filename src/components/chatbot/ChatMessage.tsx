'use client'

import { ChatMessage, ChatButton } from '@/types'

interface ChatMessageProps {
  message: ChatMessage
  onButtonClick: (value: string) => void
}

export default function ChatMessageComponent({ message, onButtonClick }: ChatMessageProps) {
  const isBot = message.type === 'bot'

  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} animate-fade-in`}>
      <div
        className={`max-w-[85%] ${
          isBot
            ? 'bg-gray-100 text-gray-800 rounded-2xl rounded-bl-md'
            : 'bg-[#1e3a5f] text-white rounded-2xl rounded-br-md'
        } px-4 py-2`}
      >
        {message.content && (
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
        )}

        {message.buttons && message.buttons.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.buttons.map((button, index) => (
              <button
                key={index}
                onClick={() => onButtonClick(button.value)}
                className="px-4 py-2 bg-white text-[#1e3a5f] text-sm font-medium rounded-full border border-gray-200 hover:bg-gray-50 hover:border-[#1e3a5f] transition-colors shadow-sm"
              >
                {button.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
