const db = require('./sqlite');

const usersDB = {
  findByEmail: (email) => {
    const row = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    return row ? mapUser(row) : null;
  },

  findById: (id) => {
    const row = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    return row ? mapUser(row) : null;
  },

  findByGoogleId: (googleId) => {
    const row = db.prepare('SELECT * FROM users WHERE google_id = ?').get(googleId);
    return row ? mapUser(row) : null;
  },

  findByResetToken: (token) => {
    const row = db.prepare('SELECT * FROM users WHERE reset_token = ?').get(token);
    return row ? mapUser(row) : null;
  },

  create: (user) => {
    db.prepare(`
      INSERT INTO users (id, name, email, password_hash, google_id, avatar, created_at)
      VALUES (@id, @name, @email, @passwordHash, @googleId, @avatar, @createdAt)
    `).run({
      id: user.id,
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash || null,
      googleId: user.googleId || null,
      avatar: user.avatar || null,
      createdAt: user.createdAt || new Date().toISOString(),
    });
    return usersDB.findById(user.id);
  },

  update: (id, fields) => {
    const allowed = ['name', 'avatar', 'passwordHash', 'googleId', 'resetToken', 'resetTokenExpiry'];
    const columnMap = {
      name: 'name',
      avatar: 'avatar',
      passwordHash: 'password_hash',
      googleId: 'google_id',
      resetToken: 'reset_token',
      resetTokenExpiry: 'reset_token_expiry',
    };

    const sets = [];
    const params = { id };

    for (const [key, value] of Object.entries(fields)) {
      if (!allowed.includes(key)) continue;
      const col = columnMap[key];
      sets.push(`${col} = @${key}`);
      params[key] = value;
    }

    if (sets.length === 0) return usersDB.findById(id);

    db.prepare(`UPDATE users SET ${sets.join(', ')} WHERE id = @id`).run(params);
    return usersDB.findById(id);
  },

  delete: (id) => {
    db.prepare('DELETE FROM users WHERE id = ?').run(id);
  },
};

// Map snake_case DB columns → camelCase JS object
function mapUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    passwordHash: row.password_hash,
    googleId: row.google_id,
    avatar: row.avatar,
    resetToken: row.reset_token,
    resetTokenExpiry: row.reset_token_expiry,
    createdAt: row.created_at,
  };
}

module.exports = usersDB;
