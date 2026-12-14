export const containerCurrencyHolders = [{
	"id": "containers",
	"name": "Containers",
	"filter": [{ "path": "type", "filters": "container" }]
}];

const coinStores = (path) => [
    { "on": "actor" },
    { "on": "holder", "holder": "containers", "path": path }
];

export const withContainerStores = (currencies) => currencies.map(currency => ({
	...currency,
	"stores": coinStores(currency.data.path)
}));

// Soft migrations give each stored coin its stores, found by its path, and leave a GM's other changes alone.
export const containerStoresMigration = (currencies) => currencies.map(currency => ({
	"data": {
        "path": currency.data.path
    },
	"stores": coinStores(currency.data.path)
}));
