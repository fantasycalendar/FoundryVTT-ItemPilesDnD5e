import previous from "./5.0.0.js";

const VERSION = "1.0.14";

export default function config() {
	const base = previous();

	// dnd5e 6.0.0 renamed the rarity and "Unknown" localization keys. Worlds set up before keep their merchant
	// columns, whose earlier keys resolve through legacy-localization.js.
	const pileDefaults = {
		merchantColumns: [
			base.PILE_DEFAULTS.merchantColumns[0],
			{
				...base.PILE_DEFAULTS.merchantColumns[1],
				condition: {
					path: "system.identified",
					value: false,
					placeholder: "DND5E.Unidentified.Title"
				},
				mapping: {
					"common": "DND5E.ITEM.Rarity.Common",
					"uncommon": "DND5E.ITEM.Rarity.Uncommon",
					"rare": "DND5E.ITEM.Rarity.Rare",
					"veryRare": "DND5E.ITEM.Rarity.VeryRare",
					"legendary": "DND5E.ITEM.Rarity.Legendary",
					"artifact": "DND5E.ITEM.Rarity.Artifact"
				}
			}
		]
	};

	// Worlds on 5.0.0's version have nothing to change. Worlds that 5.0.0 migrates from get its migration.
	const migrations = {
		[`${base.VERSION}-${VERSION}`]: {}
	};
	for (const [key, migration] of Object.entries(base.SOFT_MIGRATIONS)) {
		const from = key.split("-")[0];
		migrations[`${from}-${VERSION}`] = migration;
	}

	return {
		...base,
		"VERSION": VERSION,
		"PILE_DEFAULTS": pileDefaults,
		"SOFT_MIGRATIONS": migrations
	};
}
