-- Statistik-Labels im Projekt-Modal an die tatsächliche Berechnung anpassen:
-- - statsActive zählt Einträge mit placed UND opened (abgeschlossene Belichtungen)
-- - statsStationsCh gilt länderübergreifend (nicht nur Schweiz)
-- - statsRecord zeigt die Summe aller Belichtungstage (Gesamt)

INSERT INTO public.translations (key, de, en, fr, it, uk, ru, es)
VALUES
  ('statsActive', 'Abgeschlossen', 'Completed', 'Terminées', 'Completate', 'Завершено', 'Завершено', 'Completadas'),
  ('statsStationsCh', 'Belichtungen', 'Exposures', 'Expositions', 'Esposizioni', 'Експозицій', 'Экспозиций', 'Exposiciones'),
  ('statsRecord', 'Gesamt', 'Total', 'Total', 'Totale', 'Всього', 'Всего', 'Total')
ON CONFLICT (key) DO UPDATE SET
  de = EXCLUDED.de,
  en = EXCLUDED.en,
  fr = EXCLUDED.fr,
  it = EXCLUDED.it,
  uk = EXCLUDED.uk,
  ru = EXCLUDED.ru,
  es = EXCLUDED.es;
