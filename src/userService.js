const bcrypt = require('bcryptjs');

class UserService {
  constructor(database) {
    this.database = database;
  }

  register(email, password) {
    if (password.length < 8) {
      throw new Error('Lozinka mora imati najmanje 8 znakova.');
    }

    const user = this.database.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (user) {
      throw new Error('Nalog sa ovim emailom već postoji.');
    }

    const passwordHash = bcrypt.hashSync(password, 10);
    this.database.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)').run(email, passwordHash);
  }
}

module.exports = { UserService };
