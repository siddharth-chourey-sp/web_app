const {
  SecretsManagerClient,
  GetSecretValueCommand,
} = require("@aws-sdk/client-secrets-manager");

const client = new SecretsManagerClient({
  region: "ap-southeast-2",
});

async function getSecrets() {
  const command = new GetSecretValueCommand({
    SecretId: "rds!db-dc64e749-b04a-4001-ae1d-c34b11a194b1",
  });

  const response = await client.send(command);

  return JSON.parse(response.SecretString);
}

module.exports = getSecrets;