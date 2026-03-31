-- Preloved Marketplace Database Schema

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- Profiles table (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  avatar_url text,
  instagram_handle text not null,
  location text not null default 'Jakarta',
  bio text,
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  items_sold integer not null default 0,
  followers_count integer not null default 0,
  rating_avg numeric(2,1) not null default 0,
  rating_count integer not null default 0
);

-- Listings table
create table public.listings (
  id uuid primary key default uuid_generate_v4(),
  seller_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  category text not null check (category in (
    'Furniture', 'Electronics', 'Kitchen', 'Fashion', 'Kids',
    'Books', 'Vintage', 'Outdoor', 'Art', 'Home',
    'Fitness', 'Pet', 'Garden', 'Tech', 'Audio'
  )),
  condition text not null check (condition in ('Excellent', 'Good', 'Fair', 'For Parts')),
  price integer not null check (price > 0),
  original_price integer check (original_price > 0),
  negotiable boolean not null default false,
  pickup_location text not null,
  delivery_option text not null check (delivery_option in ('Pickup Only', 'Can Arrange Delivery', 'Shipping Available')),
  instagram_handle text not null,
  images text[] not null default '{}',
  status text not null default 'active' check (status in ('draft', 'active', 'sold', 'expired')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Reviews table
create table public.reviews (
  id uuid primary key default uuid_generate_v4(),
  reviewer_id uuid references public.profiles(id) on delete cascade not null,
  seller_id uuid references public.profiles(id) on delete cascade not null,
  listing_id uuid references public.listings(id) on delete set null,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text not null,
  created_at timestamptz not null default now()
);

-- Follows table
create table public.follows (
  follower_id uuid references public.profiles(id) on delete cascade not null,
  following_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id)
);

-- Saved items table
create table public.saved_items (
  user_id uuid references public.profiles(id) on delete cascade not null,
  listing_id uuid references public.listings(id) on delete cascade not null,
  created_at timestamptz not null default now(),
  primary key (user_id, listing_id)
);

-- Indexes
create index idx_listings_seller on public.listings(seller_id);
create index idx_listings_category on public.listings(category);
create index idx_listings_status on public.listings(status);
create index idx_listings_created on public.listings(created_at desc);
create index idx_listings_price on public.listings(price);
create index idx_listings_location on public.listings(pickup_location);
create index idx_reviews_seller on public.reviews(seller_id);
create index idx_follows_following on public.follows(following_id);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.listings enable row level security;
alter table public.reviews enable row level security;
alter table public.follows enable row level security;
alter table public.saved_items enable row level security;

-- Profiles: anyone can read, users can update their own
create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Listings: anyone can read active, sellers manage their own
create policy "Active listings are viewable by everyone" on public.listings for select using (status = 'active' or seller_id = auth.uid());
create policy "Users can create listings" on public.listings for insert with check (auth.uid() = seller_id);
create policy "Sellers can update own listings" on public.listings for update using (auth.uid() = seller_id);
create policy "Sellers can delete own listings" on public.listings for delete using (auth.uid() = seller_id);

-- Reviews: anyone can read, authenticated users can create
create policy "Reviews are viewable by everyone" on public.reviews for select using (true);
create policy "Authenticated users can create reviews" on public.reviews for insert with check (auth.uid() = reviewer_id);

-- Follows: anyone can read, authenticated users can manage their own
create policy "Follows are viewable by everyone" on public.follows for select using (true);
create policy "Users can follow" on public.follows for insert with check (auth.uid() = follower_id);
create policy "Users can unfollow" on public.follows for delete using (auth.uid() = follower_id);

-- Saved items: users can manage their own
create policy "Users can view own saved items" on public.saved_items for select using (auth.uid() = user_id);
create policy "Users can save items" on public.saved_items for insert with check (auth.uid() = user_id);
create policy "Users can unsave items" on public.saved_items for delete using (auth.uid() = user_id);

-- Function: auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, instagram_handle)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    ''
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Function: update listing timestamp
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_listings_updated_at
  before update on public.listings
  for each row execute procedure public.update_updated_at();

-- Function: update seller stats on review
create or replace function public.update_seller_rating()
returns trigger as $$
begin
  update public.profiles
  set
    rating_avg = (select avg(rating) from public.reviews where seller_id = new.seller_id),
    rating_count = (select count(*) from public.reviews where seller_id = new.seller_id)
  where id = new.seller_id;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_review_created
  after insert on public.reviews
  for each row execute procedure public.update_seller_rating();
