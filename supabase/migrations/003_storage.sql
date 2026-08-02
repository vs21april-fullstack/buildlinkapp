-- Storage buckets for BuildLink
-- project-files: files attached to projects (PDFs, images, docs)
-- avatars: user profile photos

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'project-files',
    'project-files',
    true,
    10485760, -- 10 MB
    array[
      'image/jpeg', 'image/png', 'image/webp', 'image/gif',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ]
  ),
  (
    'avatars',
    'avatars',
    true,
    5242880, -- 5 MB
    array['image/jpeg', 'image/png', 'image/webp']
  )
on conflict (id) do nothing;

-- project-files RLS
-- Authenticated users can upload to their own project folders (path: <project_id>/...)
-- Anyone can read (bucket is public)

create policy "project-files: owners can upload to their projects"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'project-files'
    and exists (
      select 1 from public.projects p
      where p.id::text = (storage.foldername(name))[1]
        and p.owner_id = auth.uid()
    )
  );

create policy "project-files: owners can delete their files"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-files' and auth.uid() = owner);

-- avatars RLS
-- Users can upsert their own avatar (path: <user_id>/avatar.*)
-- Anyone can read (bucket is public)

create policy "avatars: users can upload their own avatar"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars: users can update their own avatar"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars: users can delete their own avatar"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
