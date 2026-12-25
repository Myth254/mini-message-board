const { Pool } = require("pg");
require("./loadEnv");

const poolConfig = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL }
  : {
      host: process.env.DB_HOST,
      user: process.env.DB_ROLE_NAME,
      database: process.env.DB_NAME || "messageboard",
      password: process.env.DB_ROLE_PASSWORD,
      port: Number(process.env.DB_PORT) || 5432
    };

if (process.env.DB_SSL === "true") {
  poolConfig.ssl = {
    rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false"
  };
}

module.exports = new Pool(poolConfig);
