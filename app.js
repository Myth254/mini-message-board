const path = require("node:path");
const express = require("express");
const indexRouter = require("./routes/indexRouter");
const messageRouter = require("./routes/messageRouter");
const createSchema = require("./db/createSchema");

const app = express()

app.use(express.urlencoded({ extended: true }));

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.set("views", path.join(__dirname, "view"));
app.set("view engine", "ejs");

app.use('/', indexRouter)
app.use('/messages', messageRouter)

const PORT = process.env.PORT || 3000;
createSchema().then(() => {
    app.listen(PORT, (error) => {
        if (error) {
            throw error;
        }
        console.log(`My first Express app - listening on port ${PORT}!`)
    })
});
