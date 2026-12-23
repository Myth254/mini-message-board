const { Router } = require("express");
const { createMessage, getAllMessages, getMessageById, renderMessageForm } = require("../controllers/messageController");

const messageRouter = Router()

messageRouter.get('/', getAllMessages)
messageRouter.get('/new', renderMessageForm)
messageRouter.get('/:messageId', getMessageById)

messageRouter.post('/new', createMessage);

module.exports = messageRouter;
