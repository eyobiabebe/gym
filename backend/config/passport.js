// backend/config/passport.js
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const FacebookStrategy = require("passport-facebook").Strategy;
const { UserModel } = require("../models");

async function findOrCreateUserFromProfile(profile, provider, done) {
  try {
    const email = profile.emails && profile.emails[0] && profile.emails[0].value;
    // Try find by providerId first
    let user = await UserModel.findOne({ where: { provider, providerId: profile.id } });
    if (!user && email) {
      // fallback: find by email (existing local account). We can link accounts or return that user
      user = await UserModel.findOne({ where: { email } });
    }

    if (!user) {
      const fullName = profile.displayName || (profile.name && `${profile.name.givenName || ""} ${profile.name.familyName || ""}`.trim());
      user = await UserModel.create({
        fullName: fullName || "No Name",
        email: email || `${provider}-${profile.id}@noemail.local`,
        password: null,
        role: "member",
        provider,
        providerId: profile.id,
      });
    } else {
      // If found by email but providerId not set, update provider fields:
      if (!user.providerId) {
        user.provider = provider;
        user.providerId = profile.id;
        await user.save();
      }
    }

    return done(null, user);
  } catch (err) {
    return done(err, null);
  }
}

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: (process.env.SERVER_ROOT || "") + "/auth/google/callback"
}, (accessToken, refreshToken, profile, done) => {
  findOrCreateUserFromProfile(profile, "google", done);
}));

passport.use(new FacebookStrategy({
  clientID: process.env.FACEBOOK_CLIENT_ID,
  clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
  callbackURL: (process.env.SERVER_ROOT || "") + "/auth/facebook/callback",
  profileFields: ["id", "emails", "name", "displayName"]
}, (accessToken, refreshToken, profile, done) => {
  findOrCreateUserFromProfile(profile, "facebook", done);
}));

// We won't use session serialize/deserialize since we return JWT
module.exports = passport;
