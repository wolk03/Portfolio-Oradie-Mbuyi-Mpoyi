/*
  # Gestion des messages de contact depuis /admin

  - l'admin peut marquer un message comme lu (UPDATE)
  - l'admin peut supprimer un message (DELETE)
  - limite de longueur côté base, contre les envois abusifs
*/

CREATE POLICY "Admins can update messages"
  ON contact_messages FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete messages"
  ON contact_messages FOR DELETE
  TO authenticated
  USING (public.is_admin());

ALTER TABLE contact_messages
  ADD CONSTRAINT contact_messages_length CHECK (
    char_length(name) <= 200
    AND char_length(email) <= 320
    AND char_length(subject) <= 300
    AND char_length(message) <= 5000
  );
