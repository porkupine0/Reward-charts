// Rewritten versions of test questions, used only by a Retake (driving-retake.js). Keyed by the original question's
// id; each entry is a list, one variant per retake (retake 1 uses the first, retake 2 the second, then it wraps).
// A variant is { q, choices, answer, why, page, quote }: same idea as the original with small changes (a different
// number, sign or situation, a reworded stem, different wrong choices). `page` and `quote` are checked against the
// manual like every other question (tests/driving.test.mjs). A question with no variant is retaken as it was, with
// the answer choices in a new order.
export const VARIANTS = {};
