const LEGACY_KEYS = {
	"DND5E.Unknown": "DND5E.Unidentified.Title",
	"DND5E.ItemRarityCommon": "DND5E.ITEM.Rarity.Common",
	"DND5E.ItemRarityUncommon": "DND5E.ITEM.Rarity.Uncommon",
	"DND5E.ItemRarityRare": "DND5E.ITEM.Rarity.Rare",
	"DND5E.ItemRarityVeryRare": "DND5E.ITEM.Rarity.VeryRare",
	"DND5E.ItemRarityLegendary": "DND5E.ITEM.Rarity.Legendary",
	"DND5E.ItemRarityArtifact": "DND5E.ITEM.Rarity.Artifact"
};

export function addLegacyMerchantColumnKeys() {
	if (foundry.utils.isNewerVersion("6.0.0", game.system.version)) return;
	for (const [legacy, current] of Object.entries(LEGACY_KEYS)) {
		if (game.i18n.has(legacy, false) || !game.i18n.has(current)) continue;
		foundry.utils.setProperty(game.i18n.translations, legacy, game.i18n.localize(current));
	}
}
