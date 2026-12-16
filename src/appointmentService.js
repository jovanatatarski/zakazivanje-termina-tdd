class AppointmentService {
  constructor(database) {
    this.database = database;
  }

  book(userId, treatmentId, startTime) {
    if (new Date(startTime) < new Date()) {
      throw new Error('Termin ne može biti u prošlosti.');
    }

    const appointment = this.database.prepare('SELECT * FROM appointments WHERE start_time = ?').get(startTime);
    if (appointment) {
      throw new Error('Termin je zauzet.');
    }

    this.database
      .prepare('INSERT INTO appointments (user_id, treatment_id, start_time) VALUES (?, ?, ?)')
      .run(userId, treatmentId, startTime);
  }

  getByUser(userId) {
    return this.database.prepare('SELECT * FROM appointments WHERE user_id = ?').all(userId);
  }
}

module.exports = { AppointmentService };
