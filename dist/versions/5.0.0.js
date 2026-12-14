import previous from "./4.0.0.js";
import { containerCurrencyHolders, containerStoresMigration } from "../container-currencies.js";

export default function config() {
	const base = previous();
	return {
		...base,
		"VERSION": "1.0.13",
		"SOFT_MIGRATIONS": {
			"1.0.10-1.0.13": {
				"CURRENCY_HOLDERS": containerCurrencyHolders,
				"CURRENCIES": containerStoresMigration(base.CURRENCIES)
			},
			"1.0.11-1.0.13": {
				"CURRENCY_HOLDERS": containerCurrencyHolders,
				"CURRENCIES": containerStoresMigration(base.CURRENCIES)
			},
			"1.0.12-1.0.13": {
				"CURRENCY_HOLDERS": containerCurrencyHolders,
				"CURRENCIES": containerStoresMigration(base.CURRENCIES)
			},
			"1.0.6-1.0.13": {
				"ITEM_SIMILARITIES": ["name", "type", "system.container"],
				"UNSTACKABLE_ITEM_TYPES": ["container"],
				"ITEM_FILTERS": [
					{ "path": "type", "filters": "background,class,facility,feat,race,spell,subclass" },
					{ "path": "system.type.value", "filters": "natural" }
				],
				"CURRENCY_HOLDERS": containerCurrencyHolders,
				"CURRENCIES": containerStoresMigration(base.CURRENCIES)
			}
		}
	};
}
