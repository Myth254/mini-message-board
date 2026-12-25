const pool = require("../db/pool");

async function getAllMessages(req, res) {
    const { rows } = await pool.query(`
        SELECT id, text, "user" AS user, added
        FROM messages
        ORDER BY added ASC, id ASC
    `);

    res.render('pages/messages', { title: 'Mini Messageboard', messages: rows });
}

async function getMessageById(req, res) {
    const { rows } = await pool.query(`
        SELECT id, text, "user" AS user, added
        FROM messages
        WHERE id = $1
    `, [req.params.messageId]);
    const message = rows[0];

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
    });
}

async function createMessage(req, res) {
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

    await pool.query(
        'INSERT INTO messages (text, "user") VALUES ($1, $2)',
        [values.messageText, values.messageUser]
    );

    res.redirect('/messages');
}

module.exports = { getAllMessages, getMessageById, renderMessageForm, createMessage };
