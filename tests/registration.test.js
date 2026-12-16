const { createDatabase } = require('../src/database');
const { UserService } = require('../src/userService');

describe('FZ1 - Registration', () => {
  let database;
  let userService;

  beforeEach(() => {
    database = createDatabase(':memory:');
    userService = new UserService(database);
  });

  test('TC01 - valid data creates an account', () => {
    userService.register('ana@test.com', '12345678');

    const user = database.prepare('SELECT * FROM users').get();
    expect(user?.email).toBe('ana@test.com');
  });

  test('TC02 - password with 7 characters is rejected', () => {
    expect(() => userService.register('ana@test.com', '1234567'))
      .toThrow('Lozinka mora imati najmanje 8 znakova.');
  });

  test('TC03 - taken email is rejected', () => {
    userService.register('ana@test.com', '12345678');

    expect(() => userService.register('ana@test.com', 'otherpassword'))
      .toThrow('Nalog sa ovim emailom već postoji.');
  });

  test('TC04 - password is stored as a hash', () => {
    userService.register('ana@test.com', '12345678');

    const user = database.prepare('SELECT * FROM users').get();
    expect(user?.password_hash).toMatch(/^\$2/);
  });
});
