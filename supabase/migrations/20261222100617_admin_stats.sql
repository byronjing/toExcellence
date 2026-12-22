create or replace function public.study_admin_stats(actor uuid) returns jsonb
language plpgsql stable security invoker set search_path = pg_catalog, study as $$
begin
  if not exists (select 1 from study.members where id=actor and admin) then
    raise exception '需要管理员权限' using errcode='42501';
  end if;
  return (
    with a as (
      select owner, bank, count(*) filter (where answer <> '[]'::jsonb) as answered,
        count(*) filter (where answer <> '[]'::jsonb and correct) as correct,
        count(distinct question) filter (where answer <> '[]'::jsonb) as distinct_questions,
        count(*) filter (where answer <> '[]'::jsonb and source <> 'legacy_snapshot' and received_at >= now()-interval '7 days') as week_answers,
        max(received_at) filter (where source <> 'legacy_snapshot' and answer <> '[]'::jsonb) as last_answer
      from study.attempts group by owner, bank
    ), s as (
      select owner, bank, count(*) as sessions, count(*) filter (where finished) as finished,
        max(created) as last_started from study.sessions group by owner, bank
    ), w as (
      select owner, bank, count(*) filter (where mastery<3) as mistakes from study.mistakes group by owner, bank
    ), stats as (
      select coalesce(a.owner,s.owner,w.owner) as owner, coalesce(a.bank,s.bank,w.bank) as bank,
        coalesce(a.answered,0) as answered, coalesce(a.correct,0) as correct,
        coalesce(a.distinct_questions,0) as distinct_questions, coalesce(a.week_answers,0) as week_answers,
        coalesce(s.sessions,0) as sessions, coalesce(s.finished,0) as finished,
        coalesce(w.mistakes,0) as mistakes, greatest(a.last_answer,s.last_started) as last_study
      from a full join s using (owner,bank) full join w on w.owner=coalesce(a.owner,s.owner) and w.bank=coalesce(a.bank,s.bank)
    )
    select coalesce(jsonb_agg(jsonb_build_object(
      'username',m.username,'name',m.name,
      'banks',coalesce((select jsonb_agg(jsonb_build_object(
          'id',st.bank,'name',coalesce(b.name,st.bank),'answered',st.answered,'correct',st.correct,
          'unique',st.distinct_questions,'week',st.week_answers,'sessions',st.sessions,
          'finished',st.finished,'mistakes',st.mistakes,'lastStudy',st.last_study
        ) order by st.answered desc, st.bank) from stats st left join study.banks b on b.id=st.bank where st.owner=m.id),'[]'::jsonb)
    ) order by m.name,m.username),'[]'::jsonb)
    from study.members m where not m.admin
  );
end $$;
revoke all on function public.study_admin_stats(uuid) from public, anon, authenticated;
grant execute on function public.study_admin_stats(uuid) to service_role;
