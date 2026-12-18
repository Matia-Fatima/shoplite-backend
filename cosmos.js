
const { CosmosClient } = require("@azure/cosmos");

const endpoint = process.env.COSMOS_ENDPOINT;
const key = process.env.COSMOS_KEY;

if (!endpoint || !key) {
  throw new Error("Cosmos DB credentials are missing!");
}

const client = new CosmosClient({
  endpoint,
  key
});

const database = client.database("ShopLiteDB");
const container = database.container("Products");

module.exports = container;
