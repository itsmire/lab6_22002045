const AWS = require("aws-sdk");

AWS.config.update({
  region: "us-east-1",
  endpoint: "http://localhost:8000",
  accessKeyId: "fake",
  secretAccessKey: "fake",
});

const dynamodb = new AWS.DynamoDB();

const params = {
  TableName: "Products",
  KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
  AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
  BillingMode: "PAY_PER_REQUEST",
};

dynamodb.createTable(params, (err, data) => {
  if (err) console.error("Error:", err);
  else console.log("Table created:", data);
});