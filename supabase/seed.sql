-- Fictional sample records for the Nexo Escolar schema.
-- These rows are not Supabase Auth accounts and cannot be used to sign in.

insert into public.teachers (full_name, email, subject)
values
  ('Mariana Lima', 'mariana@demo.invalid', 'Matemática'),
  ('Rafael Alves', 'rafael@demo.invalid', 'História'),
  ('Beatriz Nunes', 'beatriz@demo.invalid', 'Português')
on conflict do nothing;

insert into public.students (full_name, email, status)
values
  ('Ana Silva', 'ana@demo.invalid', 'ativo'),
  ('Bruno Costa', 'bruno@demo.invalid', 'ativo'),
  ('Carla Souza', 'carla@demo.invalid', 'ativo')
on conflict do nothing;

insert into public.classes (name, level, shift, school_year)
values
  ('2º A', 'Ensino Médio', 'Matutino', 2026),
  ('1º B', 'Ensino Médio', 'Vespertino', 2026)
on conflict (name, school_year) do nothing;

insert into public.class_subjects (class_id, teacher_id, subject_name)
select c.id, t.id, seed.subject_name
from (
  values
    ('2º A', 2026, 'mariana@demo.invalid', 'Matemática'),
    ('2º A', 2026, 'beatriz@demo.invalid', 'Português'),
    ('1º B', 2026, 'rafael@demo.invalid', 'História')
) as seed(class_name, school_year, teacher_email, subject_name)
join public.classes c
  on c.name = seed.class_name
 and c.school_year = seed.school_year
join public.teachers t
  on lower(t.email) = seed.teacher_email
on conflict (class_id, subject_name) do nothing;

insert into public.enrollments (student_id, class_id, school_year)
select s.id, c.id, c.school_year
from (
  values
    ('ana@demo.invalid', '2º A', 2026),
    ('bruno@demo.invalid', '2º A', 2026),
    ('carla@demo.invalid', '1º B', 2026)
) as seed(student_email, class_name, school_year)
join public.students s
  on lower(s.email) = seed.student_email
join public.classes c
  on c.name = seed.class_name
 and c.school_year = seed.school_year
on conflict (student_id, school_year) do nothing;

insert into public.grades (student_id, class_subject_id, term, grade)
select s.id, cs.id, seed.term, seed.grade
from (
  values
    ('ana@demo.invalid', '2º A', 2026, 'Matemática', '3º trimestre', 8.70),
    ('ana@demo.invalid', '2º A', 2026, 'Português', '3º trimestre', 9.00),
    ('bruno@demo.invalid', '2º A', 2026, 'Matemática', '3º trimestre', 7.50)
) as seed(student_email, class_name, school_year, subject_name, term, grade)
join public.students s
  on lower(s.email) = seed.student_email
join public.classes c
  on c.name = seed.class_name
 and c.school_year = seed.school_year
join public.class_subjects cs
  on cs.class_id = c.id
 and cs.subject_name = seed.subject_name
on conflict (student_id, class_subject_id, term) do nothing;

insert into public.attendance (
  student_id,
  class_subject_id,
  attendance_date,
  status
)
select s.id, cs.id, seed.attendance_date, seed.status
from (
  values
    ('ana@demo.invalid', '2º A', 2026, 'Matemática', date '2026-12-01', 'presente'),
    ('bruno@demo.invalid', '2º A', 2026, 'Matemática', date '2026-12-01', 'ausente'),
    ('carla@demo.invalid', '1º B', 2026, 'História', date '2026-12-01', 'presente')
) as seed(student_email, class_name, school_year, subject_name, attendance_date, status)
join public.students s
  on lower(s.email) = seed.student_email
join public.classes c
  on c.name = seed.class_name
 and c.school_year = seed.school_year
join public.class_subjects cs
  on cs.class_id = c.id
 and cs.subject_name = seed.subject_name
on conflict (student_id, class_subject_id, attendance_date) do nothing;

insert into public.tasks (class_subject_id, title, description, due_date)
select cs.id, seed.title, seed.description, seed.due_date
from (
  values
    ('2º A', 2026, 'Matemática', 'Lista de exercícios', 'Resolver as questões 1 a 10.', date '2026-12-08'),
    ('1º B', 2026, 'História', 'Pesquisa sobre história local', 'Entregar um resumo de uma página.', date '2026-12-10')
) as seed(class_name, school_year, subject_name, title, description, due_date)
join public.classes c
  on c.name = seed.class_name
 and c.school_year = seed.school_year
join public.class_subjects cs
  on cs.class_id = c.id
 and cs.subject_name = seed.subject_name
on conflict (class_subject_id, title, due_date) do nothing;

insert into public.notices (title, body, published_on)
values
  ('Calendário de avaliações', 'Consulte com seus professores as datas das próximas avaliações.', date '2026-12-02'),
  ('Reunião de famílias', 'A reunião pedagógica será realizada no dia 10 de dezembro.', date '2026-12-02')
on conflict (title, published_on) do nothing;
