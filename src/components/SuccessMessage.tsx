interface SuccessMessageProps {
  message: string
  onClose?: () => void
}

export function SuccessMessage({ message, onClose }: SuccessMessageProps) {
  return (
    <div className="fixed top-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded shadow-lg z-50">
      <div className="flex items-center justify-between">
        <span>{message}</span>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-4 font-bold text-green-700 hover:text-green-900"
          >
            ×
          </button>
        )}
      </div>
    </div>
  )
}
