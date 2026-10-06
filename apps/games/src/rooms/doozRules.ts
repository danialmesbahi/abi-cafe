/** دوز (tic-tac-toe): the rules alone, so they can be tested without a room. */

export type Mark = 'x' | 'o' | ''
export const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
] as const

/** The winning line (three cell indexes), or null. */
export function winningLine(board: readonly Mark[]): readonly number[] | null {
  for (const line of LINES) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return line
  }
  return null
}

export const isFull = (board: readonly Mark[]) => board.every((m) => m !== '')

export const canPlay = (board: readonly Mark[], cell: unknown): cell is number =>
  Number.isInteger(cell) && (cell as number) >= 0 && (cell as number) < 9 && board[cell as number] === ''
