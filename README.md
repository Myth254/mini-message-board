# Mini Message Board

A small Express and EJS message board. Visitors can browse messages, open an individual message, and post a new message.

## Requirements

- Node.js
- npm

## Run locally

Install dependencies and start the server:

```sh
npm install
node app.js
```

Then open [http://localhost:3000](http://localhost:3000). The server uses port `3000` by default; set the `PORT` environment variable to use another port.

## Routes

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Home page |
| `GET` | `/messages` | Message list, newest first |
| `GET` | `/messages/new` | New message form |
| `POST` | `/messages/new` | Create a message and return to the list |
| `GET` | `/messages/:messageId` | View one message |

## Notes

Messages are stored in memory, so new messages are lost when the server restarts. The board starts with a few sample messages.
