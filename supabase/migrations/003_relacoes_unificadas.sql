-- Relações unificadas (v3): uma entrada para os dois gêneros
-- (Amiga / Amigo = Friend). Converte os códigos antigos; rodar de novo não faz nada.
update public.birthdays set relationship = case relationship
    when 'friend_m' then 'friend'
    when 'friend_f' then 'friend'
    when 'best_friend_m' then 'best_friend'
    when 'best_friend_f' then 'best_friend'
    when 'cousin_m' then 'cousin'
    when 'cousin_f' then 'cousin'
    when 'neighbor_m' then 'neighbor'
    when 'neighbor_f' then 'neighbor'
    when 'teacher_m' then 'teacher'
    when 'teacher_f' then 'teacher'
  end
where relationship in (
  'friend_m', 'friend_f', 'best_friend_m', 'best_friend_f', 'cousin_m',
  'cousin_f', 'neighbor_m', 'neighbor_f', 'teacher_m', 'teacher_f'
);
