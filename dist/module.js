import dnd5e_2_4_1 from "./versions/2.4.1.js";
import dnd5e_3_1_2 from "./versions/3.1.2.js";
import dnd5e_3_3_0 from "./versions/3.3.0.js";
import dnd5e_4_0_0 from "./versions/4.0.0.js";
import dnd5e_5_0_0 from "./versions/5.0.0.js";
import dnd5e_6_0_0 from "./versions/6.0.0.js";
import { addLegacyMerchantColumnKeys } from "./legacy-localization.js";

const VERSIONS = {
	"2.4.1": dnd5e_2_4_1,
	"3.1.2": dnd5e_3_1_2,
	"3.3.0": dnd5e_3_3_0,
	"4.0.0": dnd5e_4_0_0,
	"5.0.0": dnd5e_5_0_0,
	"6.0.0": dnd5e_6_0_0
};

Hooks.once("i18nInit", () => {
	if (game.system.id === "dnd5e") addLegacyMerchantColumnKeys();
});

Hooks.once("item-piles-ready", async () => {
	for (const [version, config] of Object.entries(VERSIONS)) {
		game.itempiles.API.addSystemIntegration(config(), version);
	}
});
