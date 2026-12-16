const { createDatabase } = require('../src/database');
const { UserService } = require('../src/userService');
const { AppointmentService } = require('../src/appointmentService');

describe('FZ5 - Cancellation', () => {
  const ana = 1;
  const marko = 2;
  const haircut = 1;
  const appointmentId = 1;

  let appointmentService;

  beforeEach(() => {
    const database = createDatabase(':memory:');
    const userService = new UserService(database);
    userService.register('ana@test.com', '12345678');
    userService.register('marko@test.com', '12345678');

    appointmentService = new AppointmentService(database);
    appointmentService.book(ana, haircut, '2030-01-15T10:00');
  });

  test('TC12 - user cancels their own appointment', () => {
    appointmentService.cancel(appointmentId, ana);

    expect(appointmentService.getByUser(ana)).toHaveLength(0);
  });

  test('TC13 - appointment of another user cannot be cancelled', () => {
    expect(() => appointmentService.cancel(appointmentId, marko))
      .toThrow('Možete otkazati samo svoj termin.');
  });

  test('TC14 - cancelled time slot can be booked again', () => {
    appointmentService.cancel(appointmentId, ana);

    expect(() => appointmentService.book(marko, haircut, '2030-01-15T10:00'))
      .not.toThrow();
  });
});
