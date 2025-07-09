/** @type {import('ts-jest').JestConfigWithTsJest} **/
module.exports = {
  testEnvironment: "node",
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/tries/'],
  transform: {
    "^.+.tsx?$": ["ts-jest",{}],
  },
};