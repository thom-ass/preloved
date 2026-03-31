import type { Listing, Profile, Review } from '$lib/types/database';

export const mockSellers: Profile[] = [
	{
		id: '1',
		name: 'Anisa Rahma',
		avatar_url: null,
		instagram_handle: 'anisa.preloved',
		location: 'Kemang',
		bio: 'Interior designer downsizing my collection. Every piece has been carefully curated over 10 years of living in Jakarta. I believe quality items deserve a second life.',
		verified: true,
		created_at: '2025-08-15T00:00:00Z',
		items_sold: 47,
		followers_count: 234,
		rating_avg: 4.8,
		rating_count: 38
	},
	{
		id: '2',
		name: 'David Chen',
		avatar_url: null,
		instagram_handle: 'david.finds',
		location: 'PIK',
		bio: 'Expat relocating back to Singapore. Selling premium furniture and electronics from my Pantai Indah Kapuk apartment.',
		verified: true,
		created_at: '2025-10-01T00:00:00Z',
		items_sold: 23,
		followers_count: 112,
		rating_avg: 4.9,
		rating_count: 19
	},
	{
		id: '3',
		name: 'Maya Putri',
		avatar_url: null,
		instagram_handle: 'maya.vintage',
		location: 'Menteng',
		bio: 'Vintage collector specializing in mid-century modern furniture and rare books. Based in Menteng.',
		verified: true,
		created_at: '2025-06-20T00:00:00Z',
		items_sold: 89,
		followers_count: 456,
		rating_avg: 4.7,
		rating_count: 72
	},
	{
		id: '4',
		name: 'Reza Pratama',
		avatar_url: null,
		instagram_handle: 'reza.audio',
		location: 'Senayan',
		bio: 'Audiophile upgrading my setup. Selling carefully maintained hi-fi equipment and vinyl records.',
		verified: false,
		created_at: '2026-01-10T00:00:00Z',
		items_sold: 12,
		followers_count: 67,
		rating_avg: 4.6,
		rating_count: 9
	}
];

export const mockListings: Listing[] = [
	{
		id: '1',
		seller_id: '1',
		title: 'Mid-Century Teak Sideboard',
		description: 'Beautiful 1960s teak sideboard in excellent condition. Minor patina consistent with age. Danish-inspired design with brass handles. Perfect for a living room or dining area. Dimensions: 160cm x 45cm x 75cm.',
		category: 'Furniture',
		condition: 'Excellent',
		price: 8500000,
		original_price: 15000000,
		negotiable: true,
		pickup_location: 'Kemang',
		delivery_option: 'Can Arrange Delivery',
		instagram_handle: 'anisa.preloved',
		images: [
			'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
			'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800',
			'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
			'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800'
		],
		status: 'active',
		created_at: '2026-03-15T10:00:00Z',
		updated_at: '2026-03-15T10:00:00Z',
		seller: mockSellers[0]
	},
	{
		id: '2',
		seller_id: '2',
		title: 'Herman Miller Aeron Chair',
		description: 'Size B Herman Miller Aeron chair. Fully loaded with lumbar support, tilt limiter, and adjustable arms. Used for 2 years in a home office. All mechanisms work perfectly.',
		category: 'Furniture',
		condition: 'Good',
		price: 12000000,
		original_price: 24000000,
		negotiable: false,
		pickup_location: 'PIK',
		delivery_option: 'Pickup Only',
		instagram_handle: 'david.finds',
		images: [
			'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800',
			'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800',
			'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800'
		],
		status: 'active',
		created_at: '2026-03-20T08:00:00Z',
		updated_at: '2026-03-20T08:00:00Z',
		seller: mockSellers[1]
	},
	{
		id: '3',
		seller_id: '3',
		title: 'Le Creuset Dutch Oven 26cm',
		description: 'Classic Le Creuset round Dutch oven in Flame Orange. 26cm / 5.3L capacity. Used a handful of times, practically new. Comes with original box.',
		category: 'Kitchen',
		condition: 'Excellent',
		price: 2800000,
		original_price: 5500000,
		negotiable: true,
		pickup_location: 'Menteng',
		delivery_option: 'Shipping Available',
		instagram_handle: 'maya.vintage',
		images: [
			'https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=800',
			'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800'
		],
		status: 'active',
		created_at: '2026-03-22T14:00:00Z',
		updated_at: '2026-03-22T14:00:00Z',
		seller: mockSellers[2]
	},
	{
		id: '4',
		seller_id: '4',
		title: 'Sony WH-1000XM5 Headphones',
		description: 'Sony flagship noise-cancelling headphones in silver. Incredible sound quality and ANC. Battery still holds 28+ hours. Includes original case, cable, and airplane adapter.',
		category: 'Audio',
		condition: 'Good',
		price: 3200000,
		original_price: 5499000,
		negotiable: true,
		pickup_location: 'Senayan',
		delivery_option: 'Can Arrange Delivery',
		instagram_handle: 'reza.audio',
		images: [
			'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800',
			'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'
		],
		status: 'active',
		created_at: '2026-03-25T09:00:00Z',
		updated_at: '2026-03-25T09:00:00Z',
		seller: mockSellers[3]
	},
	{
		id: '5',
		seller_id: '1',
		title: 'Vintage Brass Floor Lamp',
		description: 'Art deco inspired brass floor lamp with adjustable arm. Original patina gives it beautiful character. Works perfectly with standard E27 bulb. Height: 165cm.',
		category: 'Vintage',
		condition: 'Good',
		price: 3500000,
		original_price: null,
		negotiable: true,
		pickup_location: 'Kemang',
		delivery_option: 'Can Arrange Delivery',
		instagram_handle: 'anisa.preloved',
		images: [
			'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=800',
			'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800'
		],
		status: 'active',
		created_at: '2026-03-18T11:00:00Z',
		updated_at: '2026-03-18T11:00:00Z',
		seller: mockSellers[0]
	},
	{
		id: '6',
		seller_id: '2',
		title: 'MacBook Pro 14" M3 Pro',
		description: 'MacBook Pro 14-inch with M3 Pro chip, 18GB RAM, 512GB SSD. Space Black. Apple Care+ until Dec 2027. Battery cycle count: 87. Flawless condition.',
		category: 'Tech',
		condition: 'Excellent',
		price: 28000000,
		original_price: 34999000,
		negotiable: false,
		pickup_location: 'PIK',
		delivery_option: 'Pickup Only',
		instagram_handle: 'david.finds',
		images: [
			'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
			'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800'
		],
		status: 'active',
		created_at: '2026-03-26T16:00:00Z',
		updated_at: '2026-03-26T16:00:00Z',
		seller: mockSellers[1]
	},
	{
		id: '7',
		seller_id: '3',
		title: 'First Edition Pramoedya Collection',
		description: 'Complete Buru Quartet by Pramoedya Ananta Toer. First edition prints from the 1980s. Some yellowing consistent with age but pages are intact. A rare collector\'s set.',
		category: 'Books',
		condition: 'Fair',
		price: 4500000,
		original_price: null,
		negotiable: true,
		pickup_location: 'Menteng',
		delivery_option: 'Shipping Available',
		instagram_handle: 'maya.vintage',
		images: [
			'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
			'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800'
		],
		status: 'active',
		created_at: '2026-03-12T13:00:00Z',
		updated_at: '2026-03-12T13:00:00Z',
		seller: mockSellers[2]
	},
	{
		id: '8',
		seller_id: '1',
		title: 'Muji Oak Dining Table',
		description: 'Muji solid oak dining table, seats 6. Minimalist Japanese design. Some minor scratches on surface from daily use. Dimensions: 150cm x 80cm x 72cm.',
		category: 'Furniture',
		condition: 'Good',
		price: 6000000,
		original_price: 12000000,
		negotiable: true,
		pickup_location: 'Kemang',
		delivery_option: 'Can Arrange Delivery',
		instagram_handle: 'anisa.preloved',
		images: [
			'https://images.unsplash.com/photo-1549497538-303791108f95?w=800',
			'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=800'
		],
		status: 'active',
		created_at: '2026-03-28T07:00:00Z',
		updated_at: '2026-03-28T07:00:00Z',
		seller: mockSellers[0]
	},
	{
		id: '9',
		seller_id: '4',
		title: 'Yamaha HS5 Studio Monitors (Pair)',
		description: 'Pair of Yamaha HS5 powered studio monitors. Excellent flat frequency response for mixing. Includes original boxes and power cables. Used in a treated home studio.',
		category: 'Audio',
		condition: 'Excellent',
		price: 4200000,
		original_price: 6800000,
		negotiable: false,
		pickup_location: 'Senayan',
		delivery_option: 'Pickup Only',
		instagram_handle: 'reza.audio',
		images: [
			'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800',
			'https://images.unsplash.com/photo-1593078166039-c9878df5c2ed?w=800'
		],
		status: 'active',
		created_at: '2026-03-27T10:00:00Z',
		updated_at: '2026-03-27T10:00:00Z',
		seller: mockSellers[3]
	},
	{
		id: '10',
		seller_id: '3',
		title: 'Rattan Peacock Chair',
		description: 'Stunning vintage rattan peacock chair from the 1970s. Gorgeous fan-back design. Minor wear on armrests. A true statement piece for any room.',
		category: 'Vintage',
		condition: 'Good',
		price: 5500000,
		original_price: null,
		negotiable: true,
		pickup_location: 'Menteng',
		delivery_option: 'Can Arrange Delivery',
		instagram_handle: 'maya.vintage',
		images: [
			'https://images.unsplash.com/photo-1520981825232-ece5fae45120?w=800',
			'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'
		],
		status: 'active',
		created_at: '2026-03-24T15:00:00Z',
		updated_at: '2026-03-24T15:00:00Z',
		seller: mockSellers[2]
	},
	{
		id: '11',
		seller_id: '2',
		title: 'Dyson V15 Detect Vacuum',
		description: 'Dyson V15 Detect cordless vacuum. Laser dust detection still works great. Comes with all original attachments and wall mount. Battery holds about 50 minutes on eco mode.',
		category: 'Electronics',
		condition: 'Good',
		price: 7500000,
		original_price: 12999000,
		negotiable: true,
		pickup_location: 'PIK',
		delivery_option: 'Pickup Only',
		instagram_handle: 'david.finds',
		images: [
			'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800'
		],
		status: 'active',
		created_at: '2026-03-23T12:00:00Z',
		updated_at: '2026-03-23T12:00:00Z',
		seller: mockSellers[1]
	},
	{
		id: '12',
		seller_id: '1',
		title: 'Handwoven Tenun Ikat Runner',
		description: 'Traditional Indonesian tenun ikat textile from Flores. Handwoven with natural indigo dye. Perfect as a table runner or wall hanging. 200cm x 45cm.',
		category: 'Art',
		condition: 'Excellent',
		price: 1800000,
		original_price: null,
		negotiable: true,
		pickup_location: 'Kemang',
		delivery_option: 'Shipping Available',
		instagram_handle: 'anisa.preloved',
		images: [
			'https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800'
		],
		status: 'sold',
		created_at: '2026-02-10T09:00:00Z',
		updated_at: '2026-03-01T14:00:00Z',
		seller: mockSellers[0]
	}
];

export const mockReviews: Review[] = [
	{
		id: '1',
		reviewer_id: '2',
		seller_id: '1',
		listing_id: '12',
		rating: 5,
		comment: 'Anisa was incredibly responsive and honest about the condition of the textile. The ikat runner was even more beautiful in person. Smooth transaction!',
		created_at: '2026-03-02T10:00:00Z',
		reviewer: mockSellers[1],
		listing: mockListings[11]
	},
	{
		id: '2',
		reviewer_id: '3',
		seller_id: '1',
		listing_id: '1',
		rating: 5,
		comment: 'Great seller. Very punctual for the meetup and item was exactly as described. Would buy from Anisa again.',
		created_at: '2026-03-10T08:00:00Z',
		reviewer: mockSellers[2]
	},
	{
		id: '3',
		reviewer_id: '1',
		seller_id: '2',
		listing_id: '2',
		rating: 5,
		comment: 'David was very professional. The Aeron chair was in perfect condition. Quick and easy transaction in PIK.',
		created_at: '2026-03-21T11:00:00Z',
		reviewer: mockSellers[0]
	},
	{
		id: '4',
		reviewer_id: '4',
		seller_id: '3',
		listing_id: '7',
		rating: 4,
		comment: 'Maya has an amazing collection. The books were as described. Shipping was well-packed. Minor delay in response but overall great experience.',
		created_at: '2026-03-14T16:00:00Z',
		reviewer: mockSellers[3]
	}
];

export const neighborhoods = [
	'Kemang', 'Menteng', 'PIK', 'Senayan', 'Kebayoran Baru',
	'Pondok Indah', 'SCBD', 'Kelapa Gading', 'Tebet', 'Cikini',
	'Gandaria', 'Cipete', 'Kuningan', 'Sudirman', 'Thamrin'
];

export const categories = [
	'Furniture', 'Electronics', 'Kitchen', 'Fashion', 'Kids',
	'Books', 'Vintage', 'Outdoor', 'Art', 'Home',
	'Fitness', 'Pet', 'Garden', 'Tech', 'Audio'
] as const;

export const conditions = ['Excellent', 'Good', 'Fair', 'For Parts'] as const;

export const deliveryOptions = ['Pickup Only', 'Can Arrange Delivery', 'Shipping Available'] as const;
