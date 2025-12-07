"use client";
import React, { useState, useEffect } from 'react';
import Node from './Node';
import Arrow from './Arrow';

interface LinkedListVisualizerProps {
    type: 'sll' | 'dll' | 'cll';
}

const LinkedListVisualizer: React.FC<LinkedListVisualizerProps> = ({ type }) => {
    const [list, setList] = useState<number[]>([]);
    const [status, setStatus] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const [inputValue, setInputValue] = useState<string>('');
    const [inputIndex, setInputIndex] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    const API_URL = 'http://localhost:8000/api';

    const fetchList = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/${type}/traverse`);
            const data = await res.json();
            if (data.status === 'success') {
                setList(data.list);
                setStatus(data.status);
                setMessage(data.message);
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
            setMessage('Failed to fetch list');
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchList();
    }, [type]);

    const handleInsert = async (insertType: 'begin' | 'end' | 'pos') => {
        if (!inputValue) return;
        setLoading(true);
        try {
            const body: any = { value: parseInt(inputValue), type: insertType };
            if (insertType === 'pos') body.index = parseInt(inputIndex);

            const res = await fetch(`${API_URL}/${type}/insert`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            const data = await res.json();
            if (data.status === 'success') {
                setList(data.list);
                setMessage(data.message);
                setInputValue('');
                setInputIndex('');
            } else {
                setMessage(data.message);
            }
        } catch (error) {
            setMessage('Operation failed');
        }
        setLoading(false);
    };

    const handleDelete = async (deleteType: 'begin' | 'end' | 'pos' | 'value') => {
        setLoading(true);
        try {
            const body: any = { type: deleteType };
            if (deleteType === 'pos') body.index = parseInt(inputIndex);
            if (deleteType === 'value') body.value = parseInt(inputValue);

            const res = await fetch(`${API_URL}/${type}/delete`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            const data = await res.json();
            if (data.status === 'success') {
                setList(data.list);
                setMessage(data.message);
                if (deleteType === 'value') setInputValue('');
                if (deleteType === 'pos') setInputIndex('');
            } else {
                setMessage(data.message);
            }
        } catch (error) {
            setMessage('Operation failed');
        }
        setLoading(false);
    };

    const handleSearch = async () => {
        if (!inputValue) return;
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/${type}/search`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ value: parseInt(inputValue) })
            });
            const data = await res.json();
            setMessage(data.message);
        } catch (error) {
            setMessage('Operation failed');
        }
        setLoading(false);
    };

    return (
        <div className="flex flex-col items-center w-full p-8">
            <h2 className="text-3xl font-bold text-neon-blue mb-8 uppercase tracking-widest">{type.toUpperCase()} Simulation</h2>

            {/* Visualization Area */}
            <div className="min-h-[200px] w-full bg-gray-900/50 rounded-xl mb-8 border border-gray-800 shadow-inner overflow-x-auto">
                {list.length === 0 ? (
                    <div className="w-full h-[200px] flex items-center justify-center text-gray-500">List is empty</div>
                ) : (
                    <div className="relative inline-flex items-center p-8 pb-20 justify-start">
                        {list.map((val, idx) => (
                            <React.Fragment key={idx}>
                                <Node
                                    value={val}
                                    isHead={idx === 0}
                                    isTail={idx === list.length - 1}
                                />
                                {idx < list.length - 1 && <Arrow double={type === 'dll'} />}
                            </React.Fragment>
                        ))}

                        {/* CLL Connection Line */}
                        {type === 'cll' && list.length > 1 && (
                            <div className="absolute bottom-8 left-16 right-16 h-8 border-b-2 border-l-2 border-r-2 border-neon-green rounded-b-xl pointer-events-none opacity-80">
                                {/* Arrow pointing up to Head (Left side) */}
                                <div className="absolute -top-2 -left-[6px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-neon-green"></div>
                            </div>
                        )}
                        {type === 'cll' && list.length === 1 && (
                            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-8 h-8 border-2 border-neon-green rounded-full border-t-transparent rotate-45"></div>
                        )}
                    </div>
                )}
            </div>

            {/* Status Message */}
            <div className={`mb-6 p-4 rounded-lg border ${message.includes('error') || message.includes('failed') ? 'border-red-500 bg-red-500/10 text-red-500' : 'border-neon-green bg-neon-green/10 text-neon-green'} w-full max-w-2xl text-center`}>
                {loading ? 'Processing...' : message || 'Ready'}
            </div>

            {/* Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
                {/* Inputs */}
                <div className="flex flex-col gap-4 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-2">Inputs</h3>
                    <input
                        type="number"
                        placeholder="Value"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        className="p-3 bg-black border border-gray-600 rounded text-white focus:border-neon-blue outline-none transition-colors"
                    />
                    <input
                        type="number"
                        placeholder="Index (for Pos operations)"
                        value={inputIndex}
                        onChange={(e) => setInputIndex(e.target.value)}
                        className="p-3 bg-black border border-gray-600 rounded text-white focus:border-neon-blue outline-none transition-colors"
                    />
                </div>

                {/* Operations */}
                <div className="flex flex-col gap-4 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
                    <h3 className="text-xl font-bold text-white mb-2">Operations</h3>
                    <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => handleInsert('begin')} className="btn-neon">Insert Begin</button>
                        <button onClick={() => handleInsert('end')} className="btn-neon">Insert End</button>
                        <button onClick={() => handleInsert('pos')} className="btn-neon">Insert at Pos</button>
                        <button onClick={handleSearch} className="btn-neon text-neon-purple border-neon-purple hover:bg-neon-purple/20">Search</button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        <button onClick={() => handleDelete('begin')} className="btn-neon-red">Delete Begin</button>
                        <button onClick={() => handleDelete('end')} className="btn-neon-red">Delete End</button>
                        <button onClick={() => handleDelete('pos')} className="btn-neon-red">Delete at Pos</button>
                        <button onClick={() => handleDelete('value')} className="btn-neon-red">Delete Value</button>
                    </div>
                    <div className="grid grid-cols-1 gap-2 mt-2">
                        <button onClick={async () => {
                            if (!inputValue || !inputIndex) return;
                            setLoading(true);
                            try {
                                const res = await fetch(`${API_URL}/${type}/update`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ index: parseInt(inputIndex), value: parseInt(inputValue) })
                                });
                                const data = await res.json();
                                if (data.status === 'success') {
                                    setList(data.list);
                                    setMessage(data.message);
                                    setInputValue('');
                                    setInputIndex('');
                                } else {
                                    setMessage(data.message);
                                }
                            } catch (error) {
                                setMessage('Operation failed');
                            }
                            setLoading(false);
                        }} className="btn-neon text-neon-green border-neon-green hover:bg-neon-green/20">Update Node (Index & Value)</button>
                        <button onClick={async () => {
                            if (!confirm('Are you sure you want to reset the list?')) return;
                            setLoading(true);
                            try {
                                const res = await fetch(`${API_URL}/${type}/reset`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' }
                                });
                                const data = await res.json();
                                if (data.status === 'success') {
                                    setList(data.list);
                                    setMessage(data.message);
                                } else {
                                    setMessage(data.message);
                                }
                            } catch (error) {
                                setMessage('Operation failed');
                            }
                            setLoading(false);
                        }} className="btn-neon text-neon-pink border-neon-pink hover:bg-neon-pink/20">Reset List</button>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .btn-neon {
                    @apply px-4 py-2 border border-neon-cyan text-neon-cyan rounded hover:bg-neon-cyan/20 transition-all duration-300 font-bold text-sm;
                }
                .btn-neon-red {
                    @apply px-4 py-2 border border-red-500 text-red-500 rounded hover:bg-red-500/20 transition-all duration-300 font-bold text-sm;
                }
            `}</style>
        </div>
    );
};

export default LinkedListVisualizer;
