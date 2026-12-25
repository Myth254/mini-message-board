const pool = require("./pool");
const createSchema = require("./createSchema");

const SQL = `
INSERT INTO messages (text, "user", added)
VALUES
    ('Welcome to the message board!', 'Elena', DEFAULT);
`;

async function main() {
    console.log("seeding...");
    try {
        await createSchema();
        await pool.query(SQL);
        console.log("done");
    } finally {
        await pool.end();
    }
}

main();
