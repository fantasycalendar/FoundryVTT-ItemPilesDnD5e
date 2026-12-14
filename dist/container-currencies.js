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

export const containerStoresMigration = (currencies) => currencies.map(currency => ({
	"data": {
        "path": currency.data.path
    },
	"stores": coinStores(currency.data.path)
}));
