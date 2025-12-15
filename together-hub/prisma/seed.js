const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Create Categories
    const categories = [
        {
            name: 'Digital Ministries & AI Tools',
            slug: 'digital-ministries-ai',
            description: 'AI-driven solutions, Bible study tools, translation tools, automation systems, church apps, livestream tools',
            icon: '🤖',
            color: '#0088cc',
            order: 1,
        },
        {
            name: 'Content Production & Media',
            slug: 'content-production-media',
            description: 'Video editing, podcast production, graphic design, animations, worship visuals',
            icon: '🎬',
            color: '#e91e63',
            order: 2,
        },
        {
            name: 'Apologetics & Educational Ministries',
            slug: 'apologetics-educational',
            description: 'Theological content creators, apologetics organizations, training programs',
            icon: '📚',
            color: '#9c27b0',
            order: 3,
        },
        {
            name: 'Logistics & Event Management',
            slug: 'logistics-event-management',
            description: 'Conference organizers, church camp logistics, on-ground event coordination',
            icon: '📋',
            color: '#ff9800',
            order: 4,
        },
        {
            name: 'Sound Engineering & Live Production',
            slug: 'sound-engineering-production',
            description: 'Audio technicians, equipment providers, livestream teams',
            icon: '🎙️',
            color: '#f44336',
            order: 5,
        },
        {
            name: 'Tourism & Pilgrimage Services',
            slug: 'tourism-pilgrimage',
            description: 'Holy Land tours, church trips, retreats',
            icon: '✈️',
            color: '#00bcd4',
            order: 6,
        },
        {
            name: 'Fundraising & Donor Management',
            slug: 'fundraising-donor-management',
            description: 'Fundraising consultants, platforms, donor engagement strategies',
            icon: '💰',
            color: '#4caf50',
            order: 7,
        },
        {
            name: 'Social Media & Digital Marketing',
            slug: 'social-media-marketing',
            description: 'Social media managers, branding experts, campaign creators',
            icon: '📱',
            color: '#2196f3',
            order: 8,
        },
        {
            name: 'Engineering, Construction & Technical Services',
            slug: 'engineering-construction',
            description: 'Soundproofing, renovation, lighting design, AV installation',
            icon: '🔧',
            color: '#607d8b',
            order: 9,
        },
        {
            name: 'Printing & Publishing',
            slug: 'printing-publishing',
            description: 'Book publishers, Christian print materials, flyers, curriculum design',
            icon: '📖',
            color: '#795548',
            order: 10,
        },
    ];

    console.log('Creating categories...');
    for (const category of categories) {
        await prisma.category.upsert({
            where: { slug: category.slug },
            update: category,
            create: category,
        });
    }
    console.log(`✅ Created ${categories.length} categories`);

    // Create Locations
    const locations = [
        // Countries
        { name: 'United States', slug: 'united-states', type: 'COUNTRY', country: 'United States' },
        { name: 'United Kingdom', slug: 'united-kingdom', type: 'COUNTRY', country: 'United Kingdom' },
        { name: 'Canada', slug: 'canada', type: 'COUNTRY', country: 'Canada' },
        { name: 'Australia', slug: 'australia', type: 'COUNTRY', country: 'Australia' },
        { name: 'Kenya', slug: 'kenya', type: 'COUNTRY', country: 'Kenya' },
        { name: 'Nigeria', slug: 'nigeria', type: 'COUNTRY', country: 'Nigeria' },
        { name: 'South Africa', slug: 'south-africa', type: 'COUNTRY', country: 'South Africa' },
        { name: 'Israel', slug: 'israel', type: 'COUNTRY', country: 'Israel' },

        // Cities
        { name: 'Nairobi', slug: 'nairobi-kenya', type: 'CITY', country: 'Kenya', city: 'Nairobi' },
        { name: 'Lagos', slug: 'lagos-nigeria', type: 'CITY', country: 'Nigeria', city: 'Lagos' },
        { name: 'Johannesburg', slug: 'johannesburg-south-africa', type: 'CITY', country: 'South Africa', city: 'Johannesburg' },
        { name: 'Cape Town', slug: 'cape-town-south-africa', type: 'CITY', country: 'South Africa', city: 'Cape Town' },
        { name: 'London', slug: 'london-uk', type: 'CITY', country: 'United Kingdom', city: 'London' },
        { name: 'New York', slug: 'new-york-usa', type: 'CITY', country: 'United States', city: 'New York' },
        { name: 'Los Angeles', slug: 'los-angeles-usa', type: 'CITY', country: 'United States', city: 'Los Angeles' },
        { name: 'Jerusalem', slug: 'jerusalem-israel', type: 'CITY', country: 'Israel', city: 'Jerusalem' },
    ];

    console.log('Creating locations...');
    for (const location of locations) {
        await prisma.location.upsert({
            where: { slug: location.slug },
            update: location,
            create: location,
        });
    }
    console.log(`✅ Created ${locations.length} locations`);

    // Create Specialties
    const specialties = [
        { name: 'AI & Machine Learning', slug: 'ai-machine-learning', description: 'Artificial intelligence and ML solutions for ministry' },
        { name: 'Bible Translation', slug: 'bible-translation', description: 'Scripture translation services and tools' },
        { name: 'Church Apps', slug: 'church-apps', description: 'Mobile and web applications for churches' },
        { name: 'Livestreaming', slug: 'livestreaming', description: 'Live video streaming services and equipment' },
        { name: 'Video Editing', slug: 'video-editing', description: 'Professional video editing and post-production' },
        { name: 'Podcast Production', slug: 'podcast-production', description: 'Audio podcast recording and production' },
        { name: 'Graphic Design', slug: 'graphic-design', description: 'Visual design for print and digital media' },
        { name: 'Worship Visuals', slug: 'worship-visuals', description: 'Motion graphics and visuals for worship services' },
        { name: 'Theological Training', slug: 'theological-training', description: 'Seminary and theological education programs' },
        { name: 'Apologetics', slug: 'apologetics', description: 'Christian apologetics and defense of faith' },
        { name: 'Conference Planning', slug: 'conference-planning', description: 'Large-scale Christian conference organization' },
        { name: 'Audio Engineering', slug: 'audio-engineering', description: 'Professional sound engineering services' },
        { name: 'Holy Land Tours', slug: 'holy-land-tours', description: 'Guided tours to biblical sites in Israel' },
        { name: 'Donor Management Software', slug: 'donor-management', description: 'CRM and donor tracking systems' },
        { name: 'Social Media Strategy', slug: 'social-media-strategy', description: 'Strategic social media planning and execution' },
        { name: 'AV Installation', slug: 'av-installation', description: 'Audio-visual equipment installation' },
        { name: 'Christian Publishing', slug: 'christian-publishing', description: 'Book and content publishing services' },
    ];

    console.log('Creating specialties...');
    for (const specialty of specialties) {
        await prisma.specialty.upsert({
            where: { slug: specialty.slug },
            update: specialty,
            create: specialty,
        });
    }
    console.log(`✅ Created ${specialties.length} specialties`);

    // Create Denominations
    const denominations = [
        { name: 'Non-denominational', slug: 'non-denominational', description: 'Not affiliated with a specific denomination' },
        { name: 'Baptist', slug: 'baptist', description: 'Baptist churches and ministries' },
        { name: 'Pentecostal', slug: 'pentecostal', description: 'Pentecostal and charismatic churches' },
        { name: 'Methodist', slug: 'methodist', description: 'Methodist churches' },
        { name: 'Presbyterian', slug: 'presbyterian', description: 'Presbyterian churches' },
        { name: 'Anglican/Episcopal', slug: 'anglican-episcopal', description: 'Anglican and Episcopal churches' },
        { name: 'Lutheran', slug: 'lutheran', description: 'Lutheran churches' },
        { name: 'Catholic', slug: 'catholic', description: 'Roman Catholic churches' },
        { name: 'Orthodox', slug: 'orthodox', description: 'Eastern Orthodox churches' },
        { name: 'Evangelical', slug: 'evangelical', description: 'Evangelical churches and ministries' },
    ];

    console.log('Creating denominations...');
    for (const denomination of denominations) {
        await prisma.denomination.upsert({
            where: { slug: denomination.slug },
            update: denomination,
            create: denomination,
        });
    }
    console.log(`✅ Created ${denominations.length} denominations`);

    console.log('✨ Database seeded successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
