const messages = [
  {
    id: "1",
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    id: "2",
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  },
  {
    id: "3",
    text: "What is going on?",
    user: "Amando",
    added: new Date()
  },
  {
    id: "4",
    text: "I think a game ...",
    user: "Charles",
    added: new Date()
  },
  {
    id: "5",
    text: "Oh nice",
    user: "Amando",
    added: new Date()
  },
  {
    id: "6",
    text: "Nice day.",
    user: "Charles",
    added: new Date()
  }
];
let nextMessageId = messages.length + 1;

function getAllMessages(req, res) {
    const latestFirst = [...messages].sort((a, b) => b.added - a.added);
    res.render('pages/messages', { title: 'Mini Messageboard', messages: latestFirst });
}

function getMessageById(req, res) {
    const message = messages.find(({ id }) => id === req.params.messageId)
    if (!message) {
        return res.status(404).send('Message not found');
    }
    res.render('pages/message', { title: 'Message Details', message });
}

function renderMessageForm(req, res) {
    res.render('form/messageForm', {
        title: 'New Message',
        error: null,
        values: { messageUser: '', messageText: '' }
    })
}

function createMessage(req, res) {
    const body = req.body ?? {};
    const values = {
        messageUser: typeof body.messageUser === 'string' ? body.messageUser.trim() : '',
        messageText: typeof body.messageText === 'string' ? body.messageText.trim() : ''
    };

    if (!values.messageUser || !values.messageText) {
        return res.status(400).render('form/messageForm', {
            title: 'New Message',
            error: 'Please enter both your name and a message.',
            values
        });
    }

    messages.push({
        id: String(nextMessageId++),
        user: values.messageUser,
        text: values.messageText,
        added: new Date()
    });
    res.redirect('/messages')
}


module.exports = { getAllMessages, getMessageById, renderMessageForm, createMessage }