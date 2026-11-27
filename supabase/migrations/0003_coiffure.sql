-- Coiffure & perruques (vu dans les réalisations du salon) — durées à ajuster dans l'espace salon
insert into public.services (slug, category, name, description, duration_min, sort, bookable) values
 ('pose-perruque','coiffure','Pose de perruque','Pose, coupe et mise en forme de votre perruque.',60,1,true),
 ('coiffure-mise-en-plis','coiffure','Coiffure & mise en plis','Boucles, ondulations, lissage, baby hair.',90,2,true),
 ('chignon-mariee','coiffure','Chignon de mariée','Chignon travaillé, fleurs et accessoires. Essai conseillé.',120,3,true);
