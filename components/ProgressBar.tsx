'use client';

interface ProgressBarProps {
    progress: number;
    status?: 'idle' | 'processing' | 'success' | 'error';
    message?: string;
}

export default function ProgressBar({ progress, status = 'idle', message }: ProgressBarProps) {
    if (status === 'idle') {
        return null;
    }

    const barColor = {
        processing: 'from-purple-500 to-pink-500',
        success: 'from-green-500 to-emerald-500',
        error: 'from-red-500 to-orange-500',
    }[status];

    const glowColor = {
        processing: 'shadow-purple-500/50',
        success: 'shadow-green-500/50',
        error: 'shadow-red-500/50',
    }[status];

    return (
        <div className="space-y-2">
            {/* Progress bar container */}
            <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                {/* Animated background for processing */}
                {status === 'processing' && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 animate-pulse" />
                )}

                {/* Progress bar */}
                <div
                    className={`
            h-full bg-gradient-to-r ${barColor} rounded-full
            transition-all duration-300 ease-out
            shadow-lg ${glowColor}
          `}
                    style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                />
            </div>

            {/* Status message */}
            {message && (
                <div className="flex items-center justify-between text-sm">
                    <span className={`
            ${status === 'processing' && 'text-purple-400'}
            ${status === 'success' && 'text-green-400'}
            ${status === 'error' && 'text-red-400'}
          `}>
                        {message}
                    </span>
                    {status === 'processing' && (
                        <span className="text-gray-500">{Math.round(progress)}%</span>
                    )}
                </div>
            )}
        </div>
    );
}
