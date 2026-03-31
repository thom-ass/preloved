export type Category =
	| 'Furniture'
	| 'Electronics'
	| 'Kitchen'
	| 'Fashion'
	| 'Kids'
	| 'Books'
	| 'Vintage'
	| 'Outdoor'
	| 'Art'
	| 'Home'
	| 'Fitness'
	| 'Pet'
	| 'Garden'
	| 'Tech'
	| 'Audio';

export type Condition = 'Excellent' | 'Good' | 'Fair' | 'For Parts';

export type DeliveryOption = 'Pickup Only' | 'Can Arrange Delivery' | 'Shipping Available';

export type ListingStatus = 'draft' | 'active' | 'sold' | 'expired';

export interface Profile {
	id: string;
	name: string;
	avatar_url: string | null;
	instagram_handle: string;
	location: string;
	bio: string | null;
	verified: boolean;
	created_at: string;
	items_sold: number;
	followers_count: number;
	rating_avg: number;
	rating_count: number;
}

export interface Listing {
	id: string;
	seller_id: string;
	title: string;
	description: string;
	category: Category;
	condition: Condition;
	price: number;
	original_price: number | null;
	negotiable: boolean;
	pickup_location: string;
	delivery_option: DeliveryOption;
	instagram_handle: string;
	images: string[];
	status: ListingStatus;
	created_at: string;
	updated_at: string;
	seller?: Profile;
}

export interface Review {
	id: string;
	reviewer_id: string;
	seller_id: string;
	listing_id: string;
	rating: number;
	comment: string;
	created_at: string;
	reviewer?: Profile;
	listing?: Listing;
}

export interface Database {
	public: {
		Tables: {
			profiles: {
				Row: Profile;
				Insert: Omit<Profile, 'created_at' | 'items_sold' | 'followers_count' | 'rating_avg' | 'rating_count'>;
				Update: Partial<Profile>;
			};
			listings: {
				Row: Listing;
				Insert: Omit<Listing, 'id' | 'created_at' | 'updated_at' | 'status'>;
				Update: Partial<Listing>;
			};
			reviews: {
				Row: Review;
				Insert: Omit<Review, 'id' | 'created_at'>;
				Update: Partial<Review>;
			};
		};
	};
}
