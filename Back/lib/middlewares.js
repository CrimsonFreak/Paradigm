const BilateralMap = require("../lib/bilateral_map");
const sessions = new BilateralMap();
const axios = require("axios");
const { client_id, client_secret } = process.env;

const headers = {
  "Content-Type": "x-www-form-urlencoded"
}
const redirect_uri = process.env.FRONT_URL + "/auth";

async function authenticateUserFromSessionOrRefresh(req, res, next) {

  if (req.cookies?.session && sessions.get(req.cookies.session)) {
    res.locals.userId = sessions.get(req.cookies.session);
  }
  else if (req.cookies?.refresh_token) {
    await getDiscordIdFromToken("refresh_token", req.cookies.refresh_token, res);
  }

  next();
}

function logRoute(req, res, next) {
  console.log(req.method, req.url);
  next();
}

async function getDiscordIdFromToken(grant_type, token, res) {
  try {
    const data = {
      grant_type,
      client_id,
      client_secret
    }

    if (grant_type == "refresh_token") {
      data.refresh_token = token;
    }
    else {
      data.code = token;
      data.redirect_uri = redirect_uri;
    }

    const { data: auth_data } = await axios({
      url: "https://discord.com/api/v10/oauth2/token",
      method: "POST",
      headers,
      data
    });


    const { data: user_data } = await axios({
      url: "https://discord.com/api/v10/users/@me",
      method: "Get",
      headers: {
        ...headers,
        "Authorization": "Bearer " + auth_data.access_token
      },
    });
    res.locals.userId = user_data.id;


    const sessionToken = generateRandomString();
    res.cookie("refresh_token", auth_data.refresh_token, { httpOnly: true, secure: true, maxAge: 1000 * 60 * 60 * 24 * 7, sameSite: "strict" });
    res.cookie("session", sessionToken, { httpOnly: true, secure: true, sameSite: "strict" });

    sessions.set(sessionToken, user_data.id);

    return user_data.id;
  }
  catch {
    return null;
  }
}

module.exports = {
  authenticateUserFromSessionOrRefresh,
  logRoute,
  getDiscordIdFromToken
}