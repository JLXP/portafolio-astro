const WORDS_PER_MINUTE = 220;

/** Minutos de lectura aproximados de un texto Markdown (mínimo 1). */
export const estimateReadingMinutes = (markdown: string): number => {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`[\]()-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};
