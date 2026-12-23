import { useEffect, useState } from 'react';

export function useTypedText(titles) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!titles || titles.length === 0) return;

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const tick = () => {
      const current = titles[titleIndex];
      setText(current.slice(0, charIndex));

      if (!isDeleting && charIndex < current.length) {
        charIndex += 1;
        timeoutId = setTimeout(tick, 70);
      } else if (!isDeleting) {
        isDeleting = true;
        timeoutId = setTimeout(tick, 1600);
      } else if (charIndex > 0) {
        charIndex -= 1;
        timeoutId = setTimeout(tick, 35);
      } else {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        timeoutId = setTimeout(tick, 300);
      }
    };

    tick();

    return () => clearTimeout(timeoutId);
  }, [titles]);

  return text;
}
