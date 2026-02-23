const express = require('express');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const usersDB = require('../db/users');
const { generateToken, requireAuth } = require('../middleware/auth');
const { sendPasswordResetEmail } = require('../utils/mailer');

const router = express.Router();

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const JWT_SECRET = process.env.JWT_SECRET || 'dev-jwt-secret-change-in-production';

// ─── Google OAuth Setup ───────────────────────────────────────────────────────
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(
        new GoogleStrategy(
            {
                clientID: process.env.GOOGLE_CLIENT_ID,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                callbackURL: `${process.env.BACKEND_URL || 'http://localhost:3001'}/api/auth/google/callback`,
            },
            async (accessToken, refreshToken, profile, done) => {
                try {
                    const email = profile.emails[0].value;
                    let user = usersDB.findByGoogleId(profile.id);

                    if (!user) {
                        user = usersDB.findByEmail(email);
                        if (user) {
                            usersDB.update(user.id, { googleId: profile.id });
                            user.googleId = profile.id;
                        } else {
                            user = usersDB.create({
                                id: uuidv4(),
                                name: profile.displayName,
                                email,
                                passwordHash: null,
                                googleId: profile.id,
                                avatar: profile.photos?.[0]?.value || null,
                                createdAt: new Date().toISOString(),
                            });
                        }
                    }
                    return done(null, user);
                } catch (err) {
                    return done(err, null);
                }
            }
        )
    );

    passport.serializeUser((user, done) => done(null, user.id));
    passport.deserializeUser((id, done) => {
        const user = usersDB.findById(id);
        done(null, user);
    });
}

// ─── Register ─────────────────────────────────────────────────────────────────
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password are required' });
        if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });

        if (usersDB.findByEmail(email)) return res.status(409).json({ error: 'An account with this email already exists' });

        const passwordHash = await bcrypt.hash(password, 12);
        const user = usersDB.create({ id: uuidv4(), name, email, passwordHash, googleId: null, avatar: null, createdAt: new Date().toISOString() });

        const token = generateToken(user);
        res.status(201).json({ token, user: publicUser(user) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// ─── Login ────────────────────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

        const user = usersDB.findByEmail(email);
        if (!user) return res.status(401).json({ error: 'Invalid email or password' });
        if (!user.passwordHash) return res.status(401).json({ error: 'This account uses Google Sign-In. Please sign in with Google.' });

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return res.status(401).json({ error: 'Invalid email or password' });

        res.json({ token: generateToken(user), user: publicUser(user) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Login failed' });
    }
});

// ─── Get Current User ─────────────────────────────────────────────────────────
router.get('/me', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ error: 'Not authenticated' });

    try {
        const jwt = require('jsonwebtoken');
        const payload = jwt.verify(authHeader.substring(7), JWT_SECRET);
        const user = usersDB.findById(payload.userId);
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(publicUser(user));
    } catch {
        res.status(401).json({ error: 'Invalid token' });
    }
});

// ─── Update Profile ───────────────────────────────────────────────────────────
router.put('/profile', requireAuth, async (req, res) => {
    try {
        const { name, avatar } = req.body;
        const updates = {};
        if (name !== undefined) updates.name = name.trim();
        if (avatar !== undefined) updates.avatar = avatar;

        const updated = usersDB.update(req.user.id, updates);
        res.json(publicUser(updated));
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// ─── Change Password ──────────────────────────────────────────────────────────
router.put('/change-password', requireAuth, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        if (!newPassword || newPassword.length < 6) return res.status(400).json({ error: 'New password must be at least 6 characters' });

        const user = usersDB.findById(req.user.id);

        // If user has a password, verify current password
        if (user.passwordHash) {
            if (!currentPassword) return res.status(400).json({ error: 'Current password is required' });
            const valid = await bcrypt.compare(currentPassword, user.passwordHash);
            if (!valid) return res.status(401).json({ error: 'Current password is incorrect' });
        }

        const passwordHash = await bcrypt.hash(newPassword, 12);
        usersDB.update(req.user.id, { passwordHash });
        res.json({ message: 'Password updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to change password' });
    }
});

// ─── Forgot Password ──────────────────────────────────────────────────────────
router.post('/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required' });

        // Always return success to prevent email enumeration
        const user = usersDB.findByEmail(email);
        if (user && user.passwordHash !== null) {
            const token = crypto.randomBytes(32).toString('hex');
            const expiry = Date.now() + 60 * 60 * 1000; // 1 hour

            usersDB.update(user.id, { resetToken: token, resetTokenExpiry: expiry });

            const resetUrl = `${FRONTEND_URL}/reset-password?token=${token}`;
            try {
                await sendPasswordResetEmail(email, resetUrl);
            } catch (mailErr) {
                console.error('[Mailer] Failed to send reset email:', mailErr.message);
                // Still return success (don't expose mail config issues)
            }
        }

        res.json({ message: 'If an account with that email exists, a password reset link has been sent.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to process request' });
    }
});

// ─── Reset Password ───────────────────────────────────────────────────────────
router.post('/reset-password', async (req, res) => {
    try {
        const { token, password } = req.body;
        if (!token || !password) return res.status(400).json({ error: 'Token and password are required' });
        if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });

        const user = usersDB.findByResetToken(token);
        if (!user) return res.status(400).json({ error: 'Invalid or expired reset link' });
        if (user.resetTokenExpiry < Date.now()) {
            usersDB.update(user.id, { resetToken: null, resetTokenExpiry: null });
            return res.status(400).json({ error: 'Reset link has expired. Please request a new one.' });
        }

        const passwordHash = await bcrypt.hash(password, 12);
        usersDB.update(user.id, { passwordHash, resetToken: null, resetTokenExpiry: null });

        res.json({ message: 'Password reset successfully. You can now sign in.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to reset password' });
    }
});

// ─── Delete Account ───────────────────────────────────────────────────────────
router.delete('/account', requireAuth, (req, res) => {
    try {
        usersDB.delete(req.user.id); // CASCADE deletes applications
        res.json({ message: 'Account deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete account' });
    }
});

// ─── Reset Account Data ───────────────────────────────────────────────────────
router.delete('/account/data', requireAuth, (req, res) => {
    try {
        const db = require('../db/sqlite');
        db.prepare('DELETE FROM applications WHERE user_id = ?').run(req.user.id);
        res.json({ message: 'All application data deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to reset data' });
    }
});

// ─── Google OAuth ─────────────────────────────────────────────────────────────
router.get('/google', (req, res, next) => {
    if (!process.env.GOOGLE_CLIENT_ID) return res.status(503).json({ error: 'Google OAuth not configured' });
    console.log('[Google OAuth] Starting flow, callback URL:', `${process.env.BACKEND_URL || 'http://localhost:3001'}/api/auth/google/callback`);
    next();
}, passport.authenticate('google', { scope: ['profile', 'email'], session: true }));

router.get('/google/callback', (req, res, next) => {
    passport.authenticate('google', { session: true }, (err, user, info) => {
        if (err) { console.error('[Google OAuth] Error:', err.message); return res.redirect(`${FRONTEND_URL}/login?error=google_failed`); }
        if (!user) { console.error('[Google OAuth] No user. Info:', info); return res.redirect(`${FRONTEND_URL}/login?error=google_failed`); }
        console.log('[Google OAuth] Success for:', user.email);
        const token = generateToken(user);
        res.redirect(`${FRONTEND_URL}/auth/callback?token=${token}`);
    })(req, res, next);
});

// ─── Helpers ──────────────────────────────────────────────────────────────────
function publicUser(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        hasPassword: !!user.passwordHash,
        createdAt: user.createdAt,
    };
}

module.exports = router;
