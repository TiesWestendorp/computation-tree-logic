const { ROBDD } = require('reduced-ordered-binary-decision-diagrams')
const { CTL } = require('../lib/computation-tree-logic')

describe('EX', () => {
  // Three states connected as: 1 <--> 2, 1 <--> 3
  const firstPosition = CTL.variable()
  const secondPosition = CTL.variable()
  const thirdPosition = CTL.variable()

  const transition = ROBDD.and(
    ROBDD.orN([
      ROBDD.andN([firstPosition[0], ROBDD.not(secondPosition[0]), ROBDD.not(thirdPosition[0])]),
      ROBDD.andN([ROBDD.not(firstPosition[0]), secondPosition[0], ROBDD.not(thirdPosition[0])]),
      ROBDD.andN([ROBDD.not(firstPosition[0]), ROBDD.not(secondPosition[0]), thirdPosition[0]])
    ]),
    ROBDD.orN([
      ROBDD.andN([firstPosition[1], ROBDD.not(secondPosition[1]), ROBDD.not(thirdPosition[1])]),
      ROBDD.andN([ROBDD.not(firstPosition[1]), secondPosition[1], ROBDD.not(thirdPosition[1])]),
      ROBDD.andN([ROBDD.not(firstPosition[1]), ROBDD.not(secondPosition[1]), thirdPosition[1]])
    ]),
    ROBDD.orN([
      // Move from 1 to 2, or from 2 to 1
      ROBDD.andN([ROBDD.xor(...firstPosition), ROBDD.xor(...secondPosition), ROBDD.eql(...thirdPosition)]),
      // Move from 1 to 3, or from 3 to 1
      ROBDD.andN([ROBDD.xor(...firstPosition), ROBDD.eql(...secondPosition), ROBDD.xor(...thirdPosition)]),
    ])
  )

  test('State one is reachable in a single step from either state two or three', () => {
    console.warn(JSON.stringify(CTL.EX(firstPosition[0], transition)))
    expect(CTL.EX(firstPosition[0], transition)).toEqual(
      ROBDD.and(
        ROBDD.not(firstPosition[0]),
        ROBDD.xor(secondPosition[0], thirdPosition[0]))
      )
  })

  // test('State two is reachable', () => {
  //   console.warn(JSON.stringify(CTL.EX(secondPosition[0], transition)))
  //   expect(CTL.EX(secondPosition[0], transition)).toEqual(
  //     ROBDD.andN([
  //       firstPosition[0],
  //       ROBDD.not(secondPosition[0]),
  //       ROBDD.not(thirdPosition[0])
  //     ])
  //   )
  // })

})