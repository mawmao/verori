
create table public.processed_orders (
    id uuid default gen_random_uuid() primary key,
    polar_order_id text unique not null,
    user_id uuid not null,
    amount int not null,
    created_at timestamptz default now()
);

create index idx_processed_orders_polar_id on public.processed_orders(polar_order_id);

alter table public.processed_orders enable row level security;

create policy "Users can view their own processed orders"
    on public.processed_orders for select to authenticated using (auth.uid() = user_id);


create or replace function public.add_credits(p_user_id uuid, p_amount int)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
    update public.profile
    set credits = credits + p_amount
    where id = p_user_id;
end;
$$;

revoke execute on function public.add_credits(uuid, int) from authenticated, public;
grant execute on function public.add_credits(uuid, int) to service_role;
