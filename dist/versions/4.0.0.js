import previous from "./3.3.0.js";
import { containerCurrencyHolders, containerStoresMigration } from "../container-currencies.js";

export default function config() {
	const base = previous();
	return {
		...base,
		"VERSION": "1.0.9.1",
		"ITEM_FILTERS": [
			{
				"path": "type",
				"filters": "background,class,facility,feat,race,spell,subclass"
			},
			{
				"path": "system.type.value",
				"filters": "natural"
			}
		],

		// This function is an optional system handler that specifically transforms an item when it is added to actors
		"ITEM_TRANSFORMER": async (itemData) => {
			["equipped", "proficient", "prepared"].forEach(key => {
				if (itemData?.system?.[key] !== undefined) {
					delete itemData.system[key];
				}
			});
			foundry.utils.setProperty(itemData, "system.attunement", itemData?.system?.attunement ?? "");
			foundry.utils.setProperty(itemData, "system.attuned", false);
			if (itemData.type === "spell") {
				try {
					const scroll = await Item.implementation.createScrollFromSpell(itemData);
					itemData = scroll.toObject();
				} catch (err) {
				}
			}
			return itemData;
		},

		"SOFT_MIGRATIONS": {
			"1.0.9-1.0.9.1": {
				"CURRENCY_HOLDERS": containerCurrencyHolders,
				"CURRENCIES": containerStoresMigration(base.CURRENCIES)
			},
			"1.0.6-1.0.9.1": {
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
