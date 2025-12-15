'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';

interface FilterOption {
    id: string;
    name: string;
    count?: number;
}

interface FilterGroupProps {
    title: string;
    paramName: string;
    options: FilterOption[];
    selected: string[];
    onChange: (paramName: string, value: string) => void;
}

function FilterGroup({ title, paramName, options, selected, onChange }: FilterGroupProps) {
    const [isExpanded, setIsExpanded] = useState(true);

    return (
        <div className="mb-6">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex w-full items-center justify-between py-2 text-left font-semibold text-gray-900"
            >
                <span>{title}</span>
                <span className="text-xl">{isExpanded ? '−' : '+'}</span>
            </button>

            {isExpanded && (
                <div className="mt-2 space-y-2">
                    {options.map((option) => (
                        <label key={option.id} className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selected.includes(option.id)}
                                onChange={() => onChange(paramName, option.id)}
                                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">{option.name}</span>
                            {option.count !== undefined && (
                                <span className="ml-auto text-xs text-gray-500">({option.count})</span>
                            )}
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
}

interface FilterPanelProps {
    categories: FilterOption[];
    locations: FilterOption[];
    specialties: FilterOption[];
    denominations: FilterOption[];
}

export default function FilterPanel({
    categories,
    locations,
    specialties,
    denominations,
}: FilterPanelProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleFilterChange = (paramName: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        const currentValues = params.get(paramName)?.split(',') || [];

        let newValues;
        if (currentValues.includes(value)) {
            newValues = currentValues.filter((v) => v !== value);
        } else {
            newValues = [...currentValues, value];
        }

        if (newValues.length > 0) {
            params.set(paramName, newValues.join(','));
        } else {
            params.delete(paramName);
        }

        // Reset page when filtering
        params.delete('page');

        router.push(`/directory?${params.toString()}`);
    };

    const clearFilters = () => {
        router.push('/directory');
    };

    const getSelected = (paramName: string) => {
        return searchParams.get(paramName)?.split(',') || [];
    };

    return (
        <div className="w-64 flex-shrink-0 pr-8">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-bold">Filters</h2>
                {(searchParams.toString().length > 0) && (
                    <button
                        onClick={clearFilters}
                        className="text-sm text-blue-600 hover:text-blue-800"
                    >
                        Clear all
                    </button>
                )}
            </div>

            <FilterGroup
                title="Categories"
                paramName="category"
                options={categories}
                selected={getSelected('category')}
                onChange={handleFilterChange}
            />

            <FilterGroup
                title="Locations"
                paramName="location"
                options={locations}
                selected={getSelected('location')}
                onChange={handleFilterChange}
            />

            <FilterGroup
                title="Specialties"
                paramName="specialty"
                options={specialties}
                selected={getSelected('specialty')}
                onChange={handleFilterChange}
            />

            <FilterGroup
                title="Denominations"
                paramName="denomination"
                options={denominations}
                selected={getSelected('denomination')}
                onChange={handleFilterChange}
            />
        </div>
    );
}
