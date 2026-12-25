const pool = require("./pool");

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    text VARCHAR (255),
    "user" VARCHAR (255),
    added TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO messages (text, "user", added)
VALUES
    ('Welcome to the message board!', 'Elena', DEFAULT);
`;

async function main() {
    console.log("seeding...");
    try {
        await pool.query(SQL);
        console.log("done");
    } finally {
        await pool.end();
    }
}

main();
