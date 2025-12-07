import React from 'react';

interface ArrowProps {
    double?: boolean; // For DLL
}

const Arrow: React.FC<ArrowProps> = ({ double }) => {
    return (
        <div className="flex flex-col items-center justify-center mx-2 w-12">
            <div className="w-full h-1 bg-neon-cyan shadow-[0_0_5px_#00ffff] relative">
                <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-4 border-r-4 border-neon-cyan transform rotate-45"></div>
                {double && (
                    <div className="absolute left-0 -top-1.5 w-3 h-3 border-b-4 border-l-4 border-neon-cyan transform rotate-45"></div>
                )}
            </div>
            {double && (
                <div className="w-full h-1 bg-neon-cyan shadow-[0_0_5px_#00ffff] relative mt-1">
                    {/* Visual separation for double arrow */}
                </div>
            )}
        </div>
    );
};

export default Arrow;
