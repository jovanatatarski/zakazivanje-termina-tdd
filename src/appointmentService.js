class AppointmentService {
  constructor(database) {
    this.database = database;
  }

  book(userId, treatmentId, startTime) {
    if (this.isInPast(startTime)) {
      throw new Error('Termin ne može biti u prošlosti.');
    }

    if (this.isTaken(startTime)) {
      throw new Error('Termin je zauzet.');
    }

    this.database
      .prepare('INSERT INTO appointments (user_id, treatment_id, start_time) VALUES (?, ?, ?)')
      .run(userId, treatmentId, startTime);
  }

  getByUser(userId) {
    return this.database.prepare('SELECT * FROM appointments WHERE user_id = ?').all(userId);
  }

  cancel(appointmentId, userId) {
    const result = this.database
      .prepare('DELETE FROM appointments WHERE id = ? AND user_id = ?')
      .run(appointmentId, userId);

    if (result.changes === 0) {
      throw new Error('Možete otkazati samo svoj termin.');
    }
  }

  isInPast(startTime) {
    return new Date(startTime) < new Date();
  }

  isTaken(startTime) {
    const appointment = this.database.prepare('SELECT * FROM appointments WHERE start_time = ?').get(startTime);
    return appointment !== undefined;
  }
}

module.exports = { AppointmentService };
