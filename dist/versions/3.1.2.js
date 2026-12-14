import previous from "./2.4.1.js";
import { containerCurrencyHolders, containerStoresMigration, withContainerStores } from "../container-currencies.js";

export default function config() {
	const base = previous();
	return {
		...base,
		"VERSION": "1.0.7.1",
		"ITEM_SIMILARITIES": ["name", "type", "system.container"],
		"UNSTACKABLE_ITEM_TYPES": ["container"],
		"CURRENCY_HOLDERS": containerCurrencyHolders,
		"CURRENCIES": withContainerStores(base.CURRENCIES),
		"SOFT_MIGRATIONS": {
			"1.0.7-1.0.7.1": {
				"CURRENCY_HOLDERS": containerCurrencyHolders,
				"CURRENCIES": containerStoresMigration(base.CURRENCIES)
			}
		}
	};
}
