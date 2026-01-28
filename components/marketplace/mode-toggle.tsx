'use client';

interface ModeToggleProps {
    mode: 'live' | 'presale';
    onModeChange: (mode: 'live' | 'presale') => void;
}

export function ModeToggle({ mode, onModeChange }: ModeToggleProps) {
    return (
        <div className="flex gap-2 bg-card rounded-lg p-1 border border-border">
            <button
                onClick={() => onModeChange('live')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${mode === 'live'
                        ? 'bg-[#d4cfc7] text-text-primary border border-[#b8b3ab]'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
            >
                Live
            </button>
            <button
                onClick={() => onModeChange('presale')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${mode === 'presale'
                        ? 'bg-[#d4cfc7] text-text-primary border border-[#b8b3ab]'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
            >
                Presale
            </button>
        </div>
    );
}
