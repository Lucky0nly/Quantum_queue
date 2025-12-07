import React from 'react';

interface NodeProps {
    value: number;
    isHead?: boolean;
    isTail?: boolean;
    highlight?: boolean;
}

const Node: React.FC<NodeProps> = ({ value, isHead, isTail, highlight }) => {
    return (
        <div className="flex flex-col items-center relative group">
            {isHead && <span className="absolute -top-6 text-xs text-neon-blue font-bold animate-pulse">HEAD</span>}
            <div 
                className={`
                    w-16 h-16 rounded-full flex items-center justify-center 
                    border-2 text-xl font-bold shadow-[0_0_15px_rgba(0,0,0,0.5)]
                    transition-all duration-300 transform hover:scale-110
                    ${highlight 
                        ? 'border-neon-pink bg-neon-pink/20 text-neon-pink shadow-[0_0_20px_#ff00ff]' 
                        : 'border-neon-cyan bg-black/50 text-neon-cyan shadow-[0_0_10px_#00ffff]'
                    }
                `}
            >
                {value}
            </div>
            {isTail && <span className="absolute -bottom-6 text-xs text-neon-purple font-bold">TAIL</span>}
        </div>
    );
};

export default Node;
