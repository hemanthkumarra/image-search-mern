// server/routes/auth.js
const router = require('express').Router();
const passport = require('passport');

const CLIENT = process.env.CLIENT_URL || 'http://localhost:3000';

// Google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: `${CLIENT}/login` }),
  (req, res) => res.redirect(CLIENT)
);

// GitHub
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));
router.get('/github/callback',
  passport.authenticate('github', { failureRedirect: `${CLIENT}/login` }),
  (req, res) => res.redirect(CLIENT)
);

// Facebook
router.get('/facebook', passport.authenticate('facebook', { scope: ['email'] }));
router.get('/facebook/callback',
  passport.authenticate('facebook', { failureRedirect: `${CLIENT}/login` }),
  (req, res) => res.redirect(CLIENT)
);

// Logout
router.get('/logout', (req, res, next) => {
  req.logout(err => { if (err) return next(err); res.redirect(CLIENT); });
});

module.exports = router;
