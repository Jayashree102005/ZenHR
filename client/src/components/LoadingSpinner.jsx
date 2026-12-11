import { Loader2 } from "lucide-react";

function LoadingSpinner({ text = "Loading...", size = 28, className = "" }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 py-8 text-center ${className}`}
    >
      <Loader2
        className="animate-spin text-blue-600 dark:text-blue-400"
        size={size}
      />
      {text && (
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {text}
        </p>
      )}
    </div>
  );
}

export default LoadingSpinner;
