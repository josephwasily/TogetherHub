import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProviderDetailPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function ProviderDetailPage({ params }: ProviderDetailPageProps) {
    const { slug } = await params;

    const provider = await prisma.serviceProvider.findUnique({
        where: { slug },
        include: {
            categories: { include: { category: true } },
            locations: { include: { location: true } },
            specialties: { include: { specialty: true } },
            denomination: true,
        },
    });

    if (!provider) {
        notFound();
    }

    return (
        <div className="container py-8">
            {/* Breadcrumb */}
            <nav className="mb-6 text-sm text-gray-500">
                <Link href="/" className="hover:text-blue-600">Home</Link>
                <span className="mx-2">/</span>
                <Link href="/directory" className="hover:text-blue-600">Directory</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900">{provider.name}</span>
            </nav>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Content */}
                <div className="lg:col-span-2">
                    <div className="card mb-8">
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">{provider.name}</h1>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {provider.categories.map(({ category }) => (
                                        <span key={category.id} className="badge badge-primary">
                                            {category.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            {provider.logo && (
                                <img
                                    src={provider.logo}
                                    alt={`${provider.name} logo`}
                                    className="h-20 w-20 object-contain rounded-lg border border-gray-200"
                                />
                            )}
                        </div>

                        <div className="prose max-w-none text-gray-700">
                            <h3 className="text-xl font-semibold mb-3">About</h3>
                            <p className="whitespace-pre-wrap">{provider.description}</p>
                        </div>
                    </div>

                    {/* Gallery (Placeholder if no images) */}
                    {provider.images && (
                        <div className="card">
                            <h3 className="text-xl font-semibold mb-4">Gallery</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {provider.images.split(',').map((img, index) => (
                                    <img
                                        key={index}
                                        src={img.trim()}
                                        alt={`Gallery image ${index + 1}`}
                                        className="rounded-lg object-cover w-full h-48"
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Contact Info */}
                    <div className="card">
                        <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                        <ul className="space-y-3 text-sm">
                            {provider.website && (
                                <li className="flex items-center">
                                    <span className="w-6 text-xl">🌐</span>
                                    <a
                                        href={provider.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline truncate"
                                    >
                                        Visit Website
                                    </a>
                                </li>
                            )}
                            {provider.email && (
                                <li className="flex items-center">
                                    <span className="w-6 text-xl">📧</span>
                                    <a href={`mailto:${provider.email}`} className="text-blue-600 hover:underline truncate">
                                        {provider.email}
                                    </a>
                                </li>
                            )}
                            {provider.phone && (
                                <li className="flex items-center">
                                    <span className="w-6 text-xl">📞</span>
                                    <span>{provider.phone}</span>
                                </li>
                            )}
                        </ul>

                        {/* Social Media */}
                        <div className="mt-6 pt-6 border-t border-gray-100">
                            <h4 className="font-medium mb-3">Social Media</h4>
                            <div className="flex gap-3">
                                {provider.facebook && (
                                    <a href={provider.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 text-2xl">
                                        f
                                    </a>
                                )}
                                {provider.twitter && (
                                    <a href={provider.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 text-2xl">
                                        t
                                    </a>
                                )}
                                {provider.instagram && (
                                    <a href={provider.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-600 text-2xl">
                                        i
                                    </a>
                                )}
                                {provider.linkedin && (
                                    <a href={provider.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-700 text-2xl">
                                        in
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="card">
                        <h3 className="text-lg font-semibold mb-4">Details</h3>
                        <dl className="space-y-3 text-sm">
                            {provider.locations.length > 0 && (
                                <div>
                                    <dt className="text-gray-500">Location</dt>
                                    <dd className="font-medium">
                                        {provider.locations.map(l => l.location.name).join(', ')}
                                    </dd>
                                </div>
                            )}

                            {provider.denomination && (
                                <div>
                                    <dt className="text-gray-500">Denomination</dt>
                                    <dd className="font-medium">{provider.denomination.name}</dd>
                                </div>
                            )}

                            {provider.organizationName && (
                                <div>
                                    <dt className="text-gray-500">Organization</dt>
                                    <dd className="font-medium">{provider.organizationName}</dd>
                                </div>
                            )}

                            {provider.specialties.length > 0 && (
                                <div>
                                    <dt className="text-gray-500">Specialties</dt>
                                    <dd className="flex flex-wrap gap-1 mt-1">
                                        {provider.specialties.map(({ specialty }) => (
                                            <span key={specialty.id} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs">
                                                {specialty.name}
                                            </span>
                                        ))}
                                    </dd>
                                </div>
                            )}
                        </dl>
                    </div>
                </div>
            </div>
        </div>
    );
}
