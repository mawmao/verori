alter table public.profile
    add column if not exists credits integer not null default 0,
    add column if not exists monthly_usage integer not null default 0,
    add column if not exists last_reset_month text;


create or replace function public.consume_approval(p_user_id uuid)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_current_month text := to_char(now(), 'YYYY-MM');
    v_credits int;
    v_monthly_usage int;
    v_last_reset_month text;
begin
    select credits, monthly_usage, last_reset_month
        into v_credits, v_monthly_usage, v_last_reset_month
    from public.profile
    where id = p_user_id
    for update;

    if not found then
        return 'no_profile';
    end if;

    if v_last_reset_month is distinct from v_current_month then
        v_monthly_usage := 0;
        update public.profile
            set monthly_usage = 0, last_reset_month = v_current_month
            where id = p_user_id;
    end if;

    if v_monthly_usage < 3 then
        update public.profile
              set monthly_usage = v_monthly_usage + 1
              where id = p_user_id;
        return 'free';
    end if;

    if v_credits > 0 then
        update public.profile
            set credits = v_credits - 1
            where id = p_user_id;
        return 'credit';
    end if;

    return 'limit_reached';
end;
$$;


create or replace function public.get_quota_status(p_user_id uuid)
returns table (
    status text,
    free_remaining int,
    credits_remaining int
)
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_current_month text := to_char(now(), 'YYYY-MM');
    v_credits int;
    v_monthly_usage int;
    v_last_reset_month text;
begin
    select credits, monthly_usage, last_reset_month
        into v_credits, v_monthly_usage, v_last_reset_month
    from public.profile
    where id = p_user_id
    for update;

    if not found then
        return query select 'no_profile'::text, 0, 0;
        return;
    end if;

    if v_last_reset_month is distinct from v_current_month then
        v_monthly_usage := 0;
        update public.profile
            set monthly_usage = 0, last_reset_month = v_current_month
            where id = p_user_id;
    end if;

    if v_monthly_usage < 3 then
        return query select 'free'::text, (3 - v_monthly_usage), v_credits;
    elsif v_credits > 0 then
        return query select 'credit'::text, 0, v_credits;
    else
        return query select 'limit_reached'::text, 0, 0;
    end if;
end;
$$;

create or replace function public.refund_approval(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_credits int;
    v_monthly_usage int;
begin
    select credits, monthly_usage
        into v_credits, v_monthly_usage
    from public.profile
    where id = p_user_id
    for update;

    if not found then return; end if;

    if v_monthly_usage > 0 then
        update public.profile
        set monthly_usage = v_monthly_usage - 1
        where id = p_user_id;
    elsif v_credits >= 0 then
        update public.profile
        set credits = v_credits + 1
        where id = p_user_id;
    end if;
end;
$$;


grant execute on function public.consume_approval(uuid) to authenticated;
grant execute on function public.get_quota_status(uuid) to authenticated;
grant execute on function public.refund_approval(uuid) to authenticated;
