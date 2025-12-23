import hero1 from '../assets/S_hero_images/water_hero1.png';
import hero2 from '../assets/S_hero_images/water_hero2.png';
import hero3 from '../assets/S_hero_images/water_hero3.png';

export const packages = [
    {
        id: 'regular',
        name: 'Regular Entry',
        description: 'Full access to all standard water slides and pools.',
        price: { weekday: 30, weekend: 40 },
        inclusions: ['Entry Ticket', 'Locker Access', 'Pool Access'],
        image: hero1
    },
    {
        id: 'family',
        name: 'Family Blast',
        description: 'Perfect for a family of 4 (2 Adults + 2 Kids).',
        price: { weekday: 100, weekend: 140 },
        inclusions: ['4 Entry Tickets', 'Family Locker', 'Lunch Buffets'],
        isPopular: true,
        image: hero2
    },
    {
        id: 'vip',
        name: 'VIP Experience',
        description: 'Skip the queues with Fast Track access + Premium Cabana.',
        price: { weekday: 80, weekend: 100 },
        inclusions: ['Fast Track Entry', 'Private Cabana', 'Unlimited Drinks', 'Towel Service'],
        image: hero3
    },
    {
        id: 'group',
        name: 'Group Splash',
        description: 'Discounted rates for groups of 10 or more.',
        price: { weekday: 25, weekend: 35 },
        inclusions: ['Entry Tickets', 'Group Seating Area'],
        minPax: 10,
        image: hero1
    }
];

export const rides = [
    {
        id: 1,
        name: 'Tsunami Wave Pool',
        category: 'Family',
        thrillLevel: 'Medium',
        image: hero1
    },
    {
        id: 2,
        name: 'Kamikaze Drop',
        category: 'Thrill',
        thrillLevel: 'High',
        image: hero2
    },
    {
        id: 3,
        name: 'Lazy River',
        category: 'Relax',
        thrillLevel: 'Low',
        image: hero3
    },
    {
        id: 4,
        name: 'Kids Splash Zone',
        category: 'Kids',
        thrillLevel: 'Low',
        image: hero1
    }
];

export const safetyFeatures = [
    {
        title: 'Certified Lifeguards',
        description: 'International standard trained lifeguards at every pool.',
        icon: 'ShieldCheck'
    },
    {
        title: 'Regular Sanitization',
        description: 'Water quality checks every hour and facility sanitization.',
        icon: 'Sparkles'
    },
    {
        title: 'First Aid Center',
        description: 'Fully equipped medical room with paramedical staff.',
        icon: 'HeartPulse'
    }
];
