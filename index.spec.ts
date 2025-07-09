import TennisScoreTracker from './index'

describe('Tennis score tests', () => {
  describe('Tennis score first set of tests', () => {
    it('TennisScoreTracker', () => {
      var tracker = new TennisScoreTracker()
      expect(tracker).toBeTruthy()
    })
  })
})