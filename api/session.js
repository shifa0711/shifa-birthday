
/* =================================
   SESSION VERIFICATION API
================================= */

const { isAuthenticated } = require("./_session");

module.exports = function handler(req, res) {

    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "GET") {
        res.setHeader("Allow", "GET");

        return res.status(405).json({
            authenticated: false,
            message: "Method not allowed"
        });
    }

    const authenticated = isAuthenticated(req);

    return res.status(200).json({
        authenticated
    });

};
