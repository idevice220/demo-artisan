/** Espaces insécables avant la ponctuation double, % et €, pour les textes saisis par le propriétaire. */
export const typo = (s: string) => s.replace(/ ([?!:;%€»/])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
