const bcrypt = require('bcryptjs');

const MIN_PASSWORD_LENGTH = 8;

class UserService {
  constructor(database) {
    this.database = database;
  }

  register(email, password) {
    this.validatePassword(password);

    if (this.findByEmail(email)) {
      throw new Error('Nalog sa ovim emailom već postoji.');
    }

    const passwordHash = bcrypt.hashSync(password, 10);
    this.database.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)').run(email, passwordHash);
  }

  login(email, password) {
    const user = this.findByEmail(email);

    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      throw new Error('Pogrešan email ili lozinka.');
    }

    return user;
  }

  validatePassword(password) {
    if (password.length < MIN_PASSWORD_LENGTH) {
      throw new Error(`Lozinka mora imati najmanje ${MIN_PASSWORD_LENGTH} znakova.`);
    }
  }

  findByEmail(email) {
    return this.database.prepare('SELECT * FROM users WHERE email = ?').get(email);
  }
}

module.exports = { UserService };
