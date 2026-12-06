
/* =================================
   LOGOUT API
================================= */

const { clearSessionCookie } = require("./_session");

module.exports = function handler(req, res) {

    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");

        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    clearSessionCookie(res);

    return res.status(200).json({
        success: true,
        message: "Session ended"
    });

};
