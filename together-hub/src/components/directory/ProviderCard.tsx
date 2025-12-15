import Link from 'next/link';
import { ServiceProvider, Category, Location } from '@prisma/client';

type ProviderWithRelations = ServiceProvider & {
    categories: { category: Category }[];
    locations: { location: Location }[];
};

interface ProviderCardProps {
    provider: ProviderWithRelations;
}

export default function ProviderCard({ provider }: ProviderCardProps) {
    return (
        <Link
            href={`/directory/${provider.slug}`}
            className="card group block h-full no-underline transition-all hover:shadow-md"
        >
            <div className="flex h-full flex-col">
                <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                        {provider.name}
                    </h3>
                    {provider.featured && (
                        <span className="badge badge-warning text-xs">Featured</span>
                    )}
                </div>

                <p className="mt-2 line-clamp-2 flex-grow text-sm text-gray-600">
                    {provider.shortDescription || provider.description}
                </p>

                <div className="mt-4 space-y-3">
                    <div className="flex flex-wrap gap-2">
                        {provider.categories.slice(0, 3).map(({ category }) => (
                            <span key={category.id} className="badge badge-primary text-xs">
                                {category.name}
                            </span>
                        ))}
                        {provider.categories.length > 3 && (
                            <span className="text-xs text-gray-500">
                                +{provider.categories.length - 3} more
                            </span>
                        )}
                    </div>

                    {provider.locations.length > 0 && (
                        <div className="flex items-center text-xs text-gray-500">
                            <span className="mr-1">📍</span>
                            {provider.locations[0].location.name}
                            {provider.locations.length > 1 && (
                                <span className="ml-1">+{provider.locations.length - 1} more</span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
}
