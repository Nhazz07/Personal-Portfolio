import { useEffect, useState } from 'react'

/**
 * Cycles through a list of words with a typing/deleting effect.
 * Cleanly resets whenever the `words` list changes (e.g. language switch).
 */
export function useTypewriter(
  words,
  { typingSpeed = 85, deletingSpeed = 42, pauseTime = 1600 } = {}
) {
  const wordsKey = words.join('|')
  const [state, setState] = useState({
    key: wordsKey,
    wordIndex: 0,
    text: '',
    isDeleting: false,
  })

  const isFresh = state.key !== wordsKey
  const wordIndex = isFresh ? 0 : state.wordIndex
  const text = isFresh ? '' : state.text
  const isDeleting = isFresh ? false : state.isDeleting

  useEffect(() => {
    const current = words[wordIndex % words.length] || ''
    let timeout

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => {
        setState({ key: wordsKey, wordIndex, text, isDeleting: true })
      }, pauseTime)
    } else if (isDeleting && text === '') {
      timeout = setTimeout(() => {
        setState({
          key: wordsKey,
          wordIndex: wordIndex + 1,
          text: '',
          isDeleting: false,
        })
      }, typingSpeed)
    } else {
      const nextText = isDeleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1)

      timeout = setTimeout(
        () => {
          setState({ key: wordsKey, wordIndex, text: nextText, isDeleting })
        },
        isDeleting ? deletingSpeed : typingSpeed
      )
    }

    return () => clearTimeout(timeout)
  }, [wordIndex, text, isDeleting, words, wordsKey, typingSpeed, deletingSpeed, pauseTime])

  return text
}
