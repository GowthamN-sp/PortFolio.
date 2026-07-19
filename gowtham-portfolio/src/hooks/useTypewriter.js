import { useEffect, useState } from "react";

/**
 * Cycles through an array of strings with a typing / deleting animation.
 * @param {string[]} words - list of strings to type out
 * @param {object} options
 * @param {number} options.typingSpeed - ms per character while typing
 * @param {number} options.deletingSpeed - ms per character while deleting
 * @param {number} options.pauseTime - ms to pause once a word is fully typed
 */
export function useTypewriter(
  words = [],
  { typingSpeed = 90, deletingSpeed = 45, pauseTime = 1600 } = {}
) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const currentWord = words[wordIndex % words.length];

    let timeout;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        const nextText = isDeleting
          ? currentWord.substring(0, text.length - 1)
          : currentWord.substring(0, text.length + 1);
        setText(nextText);
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}
