import previous from "./3.1.2.js";
import { containerCurrencyHolders, containerStoresMigration } from "../container-currencies.js";

export default function config() {
	const base = previous();
	return {
		...base,
		"VERSION": "1.0.8.1",
		"SOFT_MIGRATIONS": {
			"1.0.8-1.0.8.1": {
				"CURRENCY_HOLDERS": containerCurrencyHolders,
				"CURRENCIES": containerStoresMigration(base.CURRENCIES)
			}
		},

		// This function is an optional system handler that specifically transforms an item when it is added to actors
		"ITEM_TRANSFORMER": async (itemData) => {
			["equipped", "proficient", "prepared", "attuned"].forEach(key => {
				if (itemData?.system?.[key] !== undefined) {
					delete itemData.system[key];
				}
			});
			if (itemData.type === "spell") {
				try {
					const scroll = await Item.implementation.createScrollFromSpell(itemData);
					itemData = scroll.toObject();
				} catch (err) {
				}
			}
			return itemData;
		}
	};
}
