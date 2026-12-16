const { createDatabase } = require('../src/database');
const { UserService } = require('../src/userService');

describe('FZ2 - Login', () => {
  let userService;

  beforeEach(() => {
    userService = new UserService(createDatabase(':memory:'));
    userService.register('ana@test.com', '12345678');
  });

  test('TC05 - valid data logs the user in', () => {
    const user = userService.login('ana@test.com', '12345678');

    expect(user?.email).toBe('ana@test.com');
  });

  test('TC06 - wrong password is rejected', () => {
    expect(() => userService.login('ana@test.com', 'wrongpassword'))
      .toThrow('Pogrešan email ili lozinka.');
  });

  test('TC07 - empty fields are rejected', () => {
    expect(() => userService.login('', ''))
      .toThrow('Pogrešan email ili lozinka.');
  });
});
