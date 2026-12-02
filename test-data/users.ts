export const validUser = {
  username: process.env.TEST_USERNAME ?? 'tomsmith',
  password: process.env.TEST_PASSWORD ?? 'SuperSecretPassword!',
};

export const invalidLoginCases = [
  {
    name: 'unknown username',
    username: 'unknownUser',
    password: 'SuperSecretPassword!',
    expectedMessage: 'Your username is invalid!',
  },
  {
    name: 'wrong password',
    username: 'tomsmith',
    password: 'wrongPassword',
    expectedMessage: 'Your password is invalid!',
  },
  {
    name: 'empty credentials',
    username: '',
    password: '',
    expectedMessage: 'Your username is invalid!',
  },
];
