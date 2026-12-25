const pool = require("./pool");

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    text VARCHAR (255),
    "user" VARCHAR (255),
    added TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
`;

async function createSchema() {
    await pool.query(SQL);
}

module.exports = createSchema;
