import type { AnswerValue } from '@abi/contracts/constants'

/**
 * A survey's answers in progress live in sessionStorage under one key (SurveyRunner). The home
 * page's «نظرت را بگو» answers the first question in place and leaves it there with `begun`, so
 * the survey opens on its second question instead of its intro. Plain module: both sides read it.
 */
export const surveyStoreKey = (surveyId: string) => `abi.survey.${surveyId}`
export const surveyDoneKey = (surveyId: string) => `${surveyStoreKey(surveyId)}.done`

export interface SavedSurvey {
  answers: Record<string, AnswerValue>
  i: number
  /** set by the home page: skip the intro, the guest has already started */
  begun?: boolean
}

export function handOffFirstAnswer(surveyId: string, questionId: string, value: AnswerValue): void {
  try {
    const saved: SavedSurvey = { answers: { [questionId]: value }, i: 1, begun: true }
    sessionStorage.setItem(surveyStoreKey(surveyId), JSON.stringify(saved))
  } catch {
    /* storage unavailable: the survey simply opens on its intro */
  }
}

/** Question types a guest can answer with one tap on the home page. */
const ASKABLE: readonly string[] = ['mood', 'single', 'rating']
export const isAskable = (q: { type: string } | undefined): boolean => Boolean(q && ASKABLE.includes(q.type))
