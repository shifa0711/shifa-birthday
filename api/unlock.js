
/* =================================
   PASSWORD UNLOCK API
================================= */

const crypto = require("crypto");

const {
    createSession,
    setSessionCookie
} = require("./_session");

module.exports = function handler(req, res) {

    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    const enteredPassword = req.body?.password;
    const correctPassword = process.env.BIRTHDAY_PASSWORD;

if (typeof enteredPassword !== "string") {
    return res.status(400).json({
        success: false,
        message: "Password was not received"
    });
}

if (!correctPassword) {
    return res.status(500).json({
        success: false,
        message: "BIRTHDAY_PASSWORD environment variable is missing"
    });
}

    const entered = Buffer.from(enteredPassword);
    const correct = Buffer.from(correctPassword);

    const passwordMatches =
        entered.length === correct.length &&
        crypto.timingSafeEqual(entered, correct);

    if (!passwordMatches) {
        return res.status(401).json({
            success: false,
            message: "Incorrect password"
        });
    }

    try {

        const token = createSession();

        setSessionCookie(res, token);

        return res.status(200).json({
            success: true,
            message: "Access granted"
        });

    } catch (error) {

        console.error("Session creation failed:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create session"
        });

    }

};
