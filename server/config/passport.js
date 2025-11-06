// server/config/passport.js
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy;
const User = require('../models/User');

module.exports = function(passport) {
  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser((id, done) => {
    User.findById(id).then(user => done(null, user)).catch(done);
  });

  // Google
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback'
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ provider: 'google', providerId: profile.id });
      if (!user) {
        user = await User.create({
          provider: 'google',
          providerId: profile.id,
          name: profile.displayName,
          email: profile.emails && profile.emails[0] && profile.emails[0].value,
          avatar: profile.photos && profile.photos[0] && profile.photos[0].value
        });
      }
      return done(null, user);
    } catch (err) { return done(err, null); }
  }));

  // GitHub
  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: '/auth/github/callback'
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails && profile.emails[0] && profile.emails[0].value;
      let user = await User.findOne({ provider: 'github', providerId: profile.id });
      if (!user) {
        user = await User.create({
          provider: 'github',
          providerId: profile.id,
          name: profile.displayName || profile.username,
          email,
          avatar: profile.photos && profile.photos[0] && profile.photos[0].value
        });
      }
      return done(null, user);
    } catch (err) { return done(err, null); }
  }));

  // Facebook (support either env name)
  const fbId = process.env.FACEBOOK_CLIENT_ID || process.env.FACEBOOK_APP_ID;
  const fbSecret = process.env.FACEBOOK_CLIENT_SECRET || process.env.FACEBOOK_APP_SECRET;
  if (fbId && fbSecret) {
    passport.use(new FacebookStrategy({
      clientID: fbId,
      clientSecret: fbSecret,
      callbackURL: '/auth/facebook/callback',
      profileFields: ['id', 'displayName', 'emails', 'photos']
    }, async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails && profile.emails[0] && profile.emails[0].value;
        let user = await User.findOne({ provider: 'facebook', providerId: profile.id });
        if (!user) {
          user = await User.create({
            provider: 'facebook',
            providerId: profile.id,
            name: profile.displayName,
            email,
            avatar: profile.photos && profile.photos[0] && profile.photos[0].value
          });
        }
        return done(null, user);
      } catch (err) { return done(err, null); }
    }));
  } else {
    console.warn('Facebook keys not found in env; skipping Facebook strategy.');
  }
};
