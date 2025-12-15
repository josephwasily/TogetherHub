import { prisma } from "@/lib/prisma";
import FilterPanel from "@/components/ui/FilterPanel";
import ProviderCard from "@/components/directory/ProviderCard";
import { Prisma } from "@prisma/client";

interface DirectoryPageProps {
    searchParams: Promise<{
        q?: string;
        category?: string;
        location?: string;
        specialty?: string;
        denomination?: string;
        page?: string;
    }>;
}

export default async function DirectoryPage({ searchParams }: DirectoryPageProps) {
    const params = await searchParams;
    const page = Number(params.page) || 1;
    const limit = 12;
    const skip = (page - 1) * limit;

    // Build filter conditions
    const where: Prisma.ServiceProviderWhereInput = {
        active: true,
    };

    if (params.q) {
        where.OR = [
            { name: { contains: params.q } }, // SQLite doesn't support mode: 'insensitive' easily in Prisma 5 without specific setup, but usually it works or we accept case sensitivity for now
            { description: { contains: params.q } },
        ];
    }

    if (params.category) {
        const categoryIds = params.category.split(',');
        where.categories = {
            some: {
                categoryId: { in: categoryIds },
            },
        };
    }

    if (params.location) {
        const locationIds = params.location.split(',');
        where.locations = {
            some: {
                locationId: { in: locationIds },
            },
        };
    }

    if (params.specialty) {
        const specialtyIds = params.specialty.split(',');
        where.specialties = {
            some: {
                specialtyId: { in: specialtyIds },
            },
        };
    }

    if (params.denomination) {
        const denominationIds = params.denomination.split(',');
        where.denominationId = { in: denominationIds };
    }

    // Fetch data
    const [providers, total] = await Promise.all([
        prisma.serviceProvider.findMany({
            where,
            include: {
                categories: { include: { category: true } },
                locations: { include: { location: true } },
            },
            skip,
            take: limit,
            orderBy: { createdAt: 'desc' },
        }),
        prisma.serviceProvider.count({ where }),
    ]);

    // Fetch filter options
    const [categories, locations, specialties, denominations] = await Promise.all([
        prisma.category.findMany({ where: { active: true }, orderBy: { name: 'asc' } }),
        prisma.location.findMany({ where: { active: true }, orderBy: { name: 'asc' } }),
        prisma.specialty.findMany({ where: { active: true }, orderBy: { name: 'asc' } }),
        prisma.denomination.findMany({ where: { active: true }, orderBy: { name: 'asc' } }),
    ]);

    return (
        <div className="container py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Directory</h1>
                <p className="mt-2 text-gray-600">
                    Find trusted service providers for your ministry.
                </p>
            </div>

            <div className="flex flex-col lg:flex-row">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 lg:flex-shrink-0 mb-8 lg:mb-0">
                    <FilterPanel
                        categories={categories}
                        locations={locations}
                        specialties={specialties}
                        denominations={denominations}
                    />
                </aside>

                {/* Main Content */}
                <main className="flex-1 lg:pl-8">
                    {/* Search Bar */}
                    <div className="mb-6">
                        <form className="flex gap-2">
                            <input
                                type="search"
                                name="q"
                                defaultValue={params.q}
                                placeholder="Search providers..."
                                className="flex-1 rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                            <button type="submit" className="btn btn-primary">
                                Search
                            </button>
                        </form>
                    </div>

                    {/* Results Grid */}
                    {providers.length > 0 ? (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {providers.map((provider) => (
                                <ProviderCard key={provider.id} provider={provider} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-gray-50 rounded-lg">
                            <p className="text-gray-500 text-lg">No providers found matching your criteria.</p>
                            <a href="/directory" className="text-blue-600 hover:underline mt-2 inline-block">
                                Clear all filters
                            </a>
                        </div>
                    )}

                    {/* Pagination */}
                    {total > limit && (
                        <div className="mt-8 flex justify-center gap-2">
                            {page > 1 && (
                                <a
                                    href={`/directory?page=${page - 1}&${new URLSearchParams({ ...params, page: '' }).toString()}`}
                                    className="btn btn-secondary"
                                >
                                    Previous
                                </a>
                            )}
                            <span className="flex items-center px-4 text-gray-600">
                                Page {page} of {Math.ceil(total / limit)}
                            </span>
                            {page * limit < total && (
                                <a
                                    href={`/directory?page=${page + 1}&${new URLSearchParams({ ...params, page: '' }).toString()}`}
                                    className="btn btn-secondary"
                                >
                                    Next
                                </a>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
