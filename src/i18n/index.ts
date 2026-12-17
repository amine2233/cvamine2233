import cvEn from "@/data/cv.en.json";
import cvFr from "@/data/cv.fr.json";

export const languages = ["fr", "en"] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = "fr";

export type CV = typeof cvFr;

const cvs: Record<Lang, CV> = {
	fr: cvFr,
	en: cvEn,
};

const ui = {
	fr: {
		about: "À propos",
		experience: "Expérience",
		education: "Formation",
		certificates: "Certifications",
		projects: "Projets",
		skills: "Compétences",
		present: "Aujourd'hui",
		portfolio: "Portfolio",
		see: "Voir",
		viewRepo: "Voir le dépôt sur GitHub",
		technologies: "Technologies utilisées",
		commandPalette: "Appuyez sur",
		commandPaletteEnd: "pour ouvrir la palette de commandes.",
		printResume: "Imprimer le CV",
		visit: "Visiter",
		copied: "Copié !",
		themeSystem: "Système",
		themeDark: "Sombre",
		themeLight: "Clair",
		summary: "Résumé :",
		responsibilities: "Responsabilités :",
		achievements: "Réalisations :",
		showMore: "Voir plus",
		showLess: "Voir moins",
	},
	en: {
		about: "About",
		experience: "Experience",
		education: "Education",
		certificates: "Certificates",
		projects: "Projects",
		skills: "Skills",
		present: "Present",
		portfolio: "Portfolio",
		see: "See",
		viewRepo: "View repository on GitHub",
		technologies: "Technologies used",
		commandPalette: "Press",
		commandPaletteEnd: "to open the command palette.",
		printResume: "Print Resume",
		visit: "Visit",
		copied: "Copied!",
		themeSystem: "System",
		themeDark: "Dark",
		themeLight: "Light",
		summary: "Summary:",
		responsibilities: "Responsibilities:",
		achievements: "Achievements:",
		showMore: "Show more",
		showLess: "Show less",
	},
} as const;

export type UIKey = keyof (typeof ui)["en"];

export function getCV(lang: Lang): CV {
	return cvs[lang];
}

export function useTranslations(lang: Lang) {
	return (key: UIKey): string => ui[lang][key];
}

export function assetUrl(path: string): string {
	if (/^https?:\/\//.test(path)) return path;
	const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
	return `${base}${path.replace(/^\.?\//, "")}`;
}
