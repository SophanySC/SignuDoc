-- Italian (it) is a signer language. The earlier language migrations may
-- already have run on an install, so the constraints are replaced here
-- instead of edited in place.
alter table public.app_settings
  drop constraint if exists app_settings_signer_language_check;
alter table public.app_settings
  add constraint app_settings_signer_language_check
  check (signer_language in ('en', 'es', 'pt-BR', 'it'));

alter table public.signers
  drop constraint if exists signers_language_check;
alter table public.signers
  add constraint signers_language_check
  check (language in ('en', 'es', 'pt-BR', 'it'));

alter table public.envelopes
  drop constraint if exists envelopes_language_check;
alter table public.envelopes
  add constraint envelopes_language_check
  check (language in ('en', 'es', 'pt-BR', 'it'));
