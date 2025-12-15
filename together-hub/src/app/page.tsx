import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  // Fetch categories and featured providers
  const categories = await prisma.category.findMany({
    where: { active: true },
    orderBy: { order: 'asc' },
    take: 10,
  });

  const featuredProviders = await prisma.serviceProvider.findMany({
    where: {
      featured: true,
      active: true,
    },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
      locations: {
        include: {
          location: true,
        },
      },
    },
    take: 6,
    orderBy: { createdAt: 'desc' },
  });

  const stats = {
    totalProviders: await prisma.serviceProvider.count({ where: { active: true } }),
    totalCategories: await prisma.category.count({ where: { active: true } }),
    totalLocations: await prisma.location.count({ where: { active: true } }),
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header style={{
        background: 'var(--header-background)',
        borderBottom: '1px solid var(--border-color)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}>
        <div className="container" style={{
          height: 'var(--header-height)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Link href="/" style={{
            fontSize: 'var(--font-size-xl)',
            fontWeight: 700,
            color: 'var(--primary)',
            textDecoration: 'none',
          }}>
            Together Hub
          </Link>
          <nav style={{ display: 'flex', gap: 'var(--spacing-lg)', alignItems: 'center' }}>
            <Link href="/directory" className="btn btn-secondary">
              Browse Directory
            </Link>
            <Link href="/admin" className="btn btn-primary">
              Admin Panel
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #0088cc 0%, #006699 100%)',
        color: 'white',
        padding: 'var(--spacing-2xl) 0',
        textAlign: 'center',
      }}>
        <div className="container">
          <h1 style={{
            fontSize: '3rem',
            fontWeight: 700,
            marginBottom: 'var(--spacing-md)',
            color: 'white',
          }}>
            Connecting Churches with Service Providers
          </h1>
          <p style={{
            fontSize: 'var(--font-size-lg)',
            marginBottom: 'var(--spacing-xl)',
            maxWidth: '700px',
            margin: '0 auto var(--spacing-xl)',
            opacity: 0.95,
          }}>
            A unified directory bringing together specialized service providers supporting churches and Christian ministries across the region
          </p>
          <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/directory" className="btn" style={{
              background: 'white',
              color: 'var(--primary)',
              fontSize: 'var(--font-size-lg)',
              padding: '0.75rem 2rem',
            }}>
              Explore Directory
            </Link>
            <Link href="/admin/providers/new" className="btn" style={{
              background: 'transparent',
              color: 'white',
              border: '2px solid white',
              fontSize: 'var(--font-size-lg)',
              padding: '0.75rem 2rem',
            }}>
              Add Your Service
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        background: 'var(--background-secondary)',
        padding: 'var(--spacing-xl) 0',
        borderBottom: '1px solid var(--border-color)',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--spacing-lg)',
            textAlign: 'center',
          }}>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>
                {stats.totalProviders}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-md)' }}>
                Service Providers
              </div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>
                {stats.totalCategories}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-md)' }}>
                Categories
              </div>
            </div>
            <div>
              <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--primary)' }}>
                {stats.totalLocations}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-md)' }}>
                Locations
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: 'var(--spacing-2xl) 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
            Service Categories
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 'var(--spacing-lg)',
          }}>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/directory?category=${category.slug}`}
                className="card"
                style={{
                  textDecoration: 'none',
                  cursor: 'pointer',
                  borderLeft: `4px solid ${category.color}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
                  <div style={{ fontSize: '2rem' }}>{category.icon}</div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontSize: 'var(--font-size-md)',
                      marginBottom: 'var(--spacing-sm)',
                      color: 'var(--foreground)',
                    }}>
                      {category.name}
                    </h3>
                    <p style={{
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--text-secondary)',
                      margin: 0,
                      lineHeight: 1.5,
                    }}>
                      {category.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Providers Section */}
      {featuredProviders.length > 0 && (
        <section style={{
          background: 'var(--background-secondary)',
          padding: 'var(--spacing-2xl) 0',
        }}>
          <div className="container">
            <h2 style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
              Featured Service Providers
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 'var(--spacing-lg)',
            }}>
              {featuredProviders.map((provider) => (
                <Link
                  key={provider.id}
                  href={`/directory/${provider.slug}`}
                  className="card"
                  style={{ textDecoration: 'none', position: 'relative' }}
                >
                  {provider.featured && (
                    <div style={{
                      position: 'absolute',
                      top: 'var(--spacing-md)',
                      right: 'var(--spacing-md)',
                    }}>
                      <span className="badge badge-warning">⭐ Featured</span>
                    </div>
                  )}
                  <h3 style={{
                    fontSize: 'var(--font-size-lg)',
                    marginBottom: 'var(--spacing-sm)',
                    color: 'var(--foreground)',
                  }}>
                    {provider.name}
                  </h3>
                  <p style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--text-secondary)',
                    marginBottom: 'var(--spacing-md)',
                    lineHeight: 1.6,
                  }}>
                    {provider.shortDescription || provider.description.substring(0, 150) + '...'}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-sm)' }}>
                    {provider.categories.slice(0, 3).map((pc) => (
                      <span key={pc.id} className="badge badge-primary">
                        {pc.category.name}
                      </span>
                    ))}
                  </div>
                  {provider.locations.length > 0 && (
                    <div style={{
                      marginTop: 'var(--spacing-md)',
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--text-muted)',
                    }}>
                      📍 {provider.locations[0].location.name}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={{
        background: 'var(--header-background)',
        borderTop: '1px solid var(--border-color)',
        padding: 'var(--spacing-xl) 0',
        marginTop: 'var(--spacing-2xl)',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 'var(--spacing-xl)',
          }}>
            <div>
              <h4 style={{ marginBottom: 'var(--spacing-md)' }}>Together Hub</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                Connecting churches and Christian ministries with specialized service providers across the region.
              </p>
            </div>
            <div>
              <h4 style={{ marginBottom: 'var(--spacing-md)' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ marginBottom: 'var(--spacing-sm)' }}>
                  <Link href="/directory">Browse Directory</Link>
                </li>
                <li style={{ marginBottom: 'var(--spacing-sm)' }}>
                  <Link href="/admin">Admin Panel</Link>
                </li>
                <li style={{ marginBottom: 'var(--spacing-sm)' }}>
                  <Link href="/about">About Us</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: 'var(--spacing-md)' }}>Contact</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                Have questions or want to add your service?<br />
                Get in touch with us today.
              </p>
            </div>
          </div>
          <div style={{
            marginTop: 'var(--spacing-xl)',
            paddingTop: 'var(--spacing-lg)',
            borderTop: '1px solid var(--border-color)',
            textAlign: 'center',
            color: 'var(--text-muted)',
            fontSize: 'var(--font-size-sm)',
          }}>
            © {new Date().getFullYear()} Together Hub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
