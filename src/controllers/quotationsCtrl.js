const { transporter } = require("../sevices/mailer");


async function sendEmail(req, res) {
    let { name, email, subject, text } = req.body

    try {

        let info = await transporter.sendMail({
            from: `${name} ${email}`, // sender address
            to: "ventas@example.com", // list of receivers
            subject, // Subject line
            text, // plain text body
            html: "<b>Hello world?</b>", // html body
        });

        console.log("Message sent: %s", info.messageId);
    } catch (err) {
        console.error(err)
    }
}

module.exports = { sendEmail }