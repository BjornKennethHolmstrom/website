import { writable, derived } from 'svelte/store';
import { aboutTranslations } from '../i18n/translations/about';
import { coreTranslations } from '../i18n/translations/core';
import { booksTranslations } from '../i18n/translations/books';
import { integrationCrisisBookTranslations } from '../i18n/translations/integration-crisis-book';
import { workingpapersTranslations } from '../i18n/translations/working-papers';
import { appsTranslations } from '../i18n/translations/apps';
import { creationsTranslations } from '../i18n/translations/creations';
import { conceptsTranslations } from '../i18n/translations/concepts';
import { coordinationTranslations } from '../i18n/translations/coordination';
import { euTranslations } from '../i18n/translations/eu';
import { mycelTranslations } from '../i18n/translations/mycel';
import { governanceSimulatorTranslations } from '../i18n/translations/simulator';
import { reportsTranslations } from '../i18n/translations/reports';
import { varietyGapTranslations } from '../i18n/translations/variety-gap';
import { synthesesTranslations } from '../i18n/translations/syntheses';

// 1. Check if we are in a browser environment
const isBrowser = typeof window !== 'undefined';

// 2. Get the saved language from localStorage, or default to 'en'
function getInitialLanguage(): 'en' | 'sv' {
	if (!isBrowser) {
		return 'en'; // Default for SSR/prerendering
	}
	const storedLang = window.localStorage.getItem('language');
	if (storedLang === 'sv') {
		return 'sv';
	}
	return 'en';
}

// 3. Always start in English, like the prerendered pages. Svelte does not correct
// {@html} text that differs from the prerendered page, so the saved language is
// applied by restoreLanguage() once the page is ready.
export const language = writable<'en' | 'sv'>('en');

// 4. Switch to the saved language, and from then on save every change
export function restoreLanguage() {
	language.set(getInitialLanguage());
	return language.subscribe((value) => {
		window.localStorage.setItem('language', value);
	});
}

// --- END OF NEW LOGIC ---

export function toggleLanguage() {
	language.update((lang) => (lang === 'en' ? 'sv' : 'en'));
}

const translations = {
	en: {
		...aboutTranslations.en,
		...coreTranslations.en,
		...booksTranslations.en,
		...integrationCrisisBookTranslations.en,
		...workingpapersTranslations.en,
		...appsTranslations.en,
		...creationsTranslations.en,
		...conceptsTranslations.en,
  ...coordinationTranslations.en,
  ...euTranslations.en,
  ...mycelTranslations.en,
  ...governanceSimulatorTranslations.en,
  ...reportsTranslations.en,
  ...varietyGapTranslations.en,
  ...synthesesTranslations.en
	},
	sv: {
		...aboutTranslations.sv,
		...coreTranslations.sv,
		...booksTranslations.sv,
		...integrationCrisisBookTranslations.sv,
		...workingpapersTranslations.sv,
		...appsTranslations.sv,
		...creationsTranslations.sv,
		...conceptsTranslations.sv,
  ...coordinationTranslations.sv,
  ...euTranslations.sv,
  ...mycelTranslations.sv,
  ...governanceSimulatorTranslations.sv,
  ...reportsTranslations.sv,
  ...varietyGapTranslations.sv,
  ...synthesesTranslations.sv
	}
};

export const t = derived(language, ($lang) => translations[$lang]);
