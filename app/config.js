// ---------- Einstellungen für Trailtag (UTM Builder) ----------
window.UTM_CONFIG = {
  name: 'Trailtag',   // Name des Tools

  // Verbindung zur Datenbank (Supabase-Projekt «utm-builder»). Dieser Schlüssel ist öffentlich und darf hier stehen.
  // NIE den «secret» oder «service_role» Schlüssel eintragen.
  url: 'https://yjlotwkuazijptdnlkdx.supabase.co',
  key: 'sb_publishable_IJuZn6NfEctV5GSZAiEY0g_P0Nbg4Yi',

  // Links auf der Anmeldeseite und unter «Konto»
  privacy: 'datenschutz.html',
  imprint: '',  // Adresse deines Impressums, falls vorhanden

  // Diese Angaben erscheinen in der Datenschutzerklärung. Leere Felder sind dort orange markiert.
  operator: {
    name: 'People Go Places',   // Name, der in der Datenschutzerklärung steht
    email: 'hello@peoplegoplaces.digital',
    web: 'Netlify, Inc., USA',   // Anbieter der Website mit Land
    webinfo: 'Netlify ist nach dem Swiss-U.S. und dem EU-U.S. Data Privacy Framework zertifiziert.',
    hoster: 'Hoststar – Multimedia Networks AG, Fraubrunnen, Schweiz, mit Servern im Netz der Hetzner Online GmbH, Deutschland',  // Anbieter für den E-Mail-Versand
  },
};
