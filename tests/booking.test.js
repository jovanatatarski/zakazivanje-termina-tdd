const { createDatabase } = require('../src/database');
const { UserService } = require('../src/userService');
const { AppointmentService } = require('../src/appointmentService');

describe('FZ3, FZ4 - Booking', () => {
  const ana = 1;
  const marko = 2;
  const haircut = 1;

  let database;
  let appointmentService;

  beforeEach(() => {
    database = createDatabase(':memory:');
    appointmentService = new AppointmentService(database);

    const userService = new UserService(database);
    userService.register('ana@test.com', '12345678');
    userService.register('marko@test.com', '12345678');
  });

  test('TC08 - free time slot is booked', () => {
    appointmentService.book(ana, haircut, '2030-01-15T10:00');

    const appointment = database.prepare('SELECT * FROM appointments').get();
    expect(appointment?.start_time).toBe('2030-01-15T10:00');
  });

  test('TC09 - time slot in the past is rejected', () => {
    expect(() => appointmentService.book(ana, haircut, '2020-01-15T10:00'))
      .toThrow('Termin ne može biti u prošlosti.');
  });

  test('TC10 - taken time slot is rejected', () => {
    appointmentService.book(ana, haircut, '2030-01-15T10:00');

    expect(() => appointmentService.book(marko, haircut, '2030-01-15T10:00'))
      .toThrow('Termin je zauzet.');
  });

  test('TC11 - user sees only their own appointments', () => {
    appointmentService.book(ana, haircut, '2030-01-15T10:00');
    appointmentService.book(marko, haircut, '2030-01-15T11:00');

    expect(appointmentService.getByUser(ana)).toHaveLength(1);
  });
});
