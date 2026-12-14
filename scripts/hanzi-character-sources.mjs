import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, nextResolve) {
    const hasExtension = [".ts", ".tsx", ".js", ".mjs", ".json"].some((extension) => specifier.endsWith(extension));
    return nextResolve(specifier.startsWith(".") && !hasExtension ? `${specifier}.ts` : specifier, context);
  }
});

const [lessonData, standardVocabularyData, workbookVocabularyData, hsk3Data, pronunciationData] = await Promise.all([
  import("../src/data.ts"),
  import("../src/standardHskVocabulary.ts"),
  import("../src/hskWorkbookVocabulary.ts"),
  import("../src/hskLevel1.ts"),
  import("../src/pronunciationCourse.ts")
]);

export const allBookLessons = Object.values(lessonData.lessonContent);
export const hanziSourceGroups = {
  bookLessons: allBookLessons,
  standardHskVocabulary: standardVocabularyData.standardHskVocabulary,
  workbookVocabulary: workbookVocabularyData.hskWorkbookVocabulary,
  hsk3Level1: hsk3Data.hsk3Level1Vocabulary,
  pronunciation: pronunciationData.pronunciationLessons
};

function collectStrings(value, output = []) {
  if (typeof value === "string") output.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, output));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectStrings(item, output));
  return output;
}

export const hanziCharacters = [...new Set(Object.values(hanziSourceGroups)
  .flatMap((group) => collectStrings(group))
  .flatMap((text) => Array.from(text))
  .filter((character) => /\p{Script=Han}/u.test(character)))].sort((left, right) => left.codePointAt(0) - right.codePointAt(0));
