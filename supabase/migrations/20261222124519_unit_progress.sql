create or replace function public.study_unit_progress(actor uuid, bank_id text)
returns jsonb language plpgsql stable security invoker set search_path=pg_catalog,study as $$
begin
  if not exists (select 1 from study.members where id=actor) then
    raise exception '需要登录权限' using errcode='42501';
  end if;
  return (
    with answered as (
      select distinct a.question
      from study.attempts a
      where a.owner=actor and a.bank=bank_id
        and jsonb_typeof(a.answer)='array' and a.answer <> '[]'::jsonb
      union
      select kv.key from study.sessions s cross join lateral jsonb_each(s.answers) kv
      where s.owner=actor and s.bank=bank_id and (s.mode <> 'exam' or s.finished)
        and jsonb_typeof(kv.value)='array' and kv.value <> '[]'::jsonb
    )
    select coalesce(jsonb_object_agg(t.unit,t.done),'{}'::jsonb)
    from (
      select u.id as unit, count(a.question)::int as done
      from study.units u
      left join study.questions q on q.bank=u.bank and q.unit=u.id
      left join answered a on a.question=q.id
      where u.bank=bank_id
      group by u.id
    ) t
  );
end $$;
revoke all on function public.study_unit_progress(uuid,text) from public, anon, authenticated;
grant execute on function public.study_unit_progress(uuid,text) to service_role;
