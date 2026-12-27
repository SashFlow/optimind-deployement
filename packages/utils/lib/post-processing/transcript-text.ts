/**
 * Tool scripts leave upper-case instructions for the model in the chat history
 * ("DO NOT REVEAL, DO NOT REPLY"). They are not part of what was said.
 */
const DIRECTIVE =
	/\b(?:DO NOT|DON'T|NEVER|IMPORTANT)\b(?:[\s,;:'-]+[A-Z0-9_']+\b)*[.!]*/g;

export function stripAgentDirectives(text: string) {
	return text
		.replace(DIRECTIVE, " ")
		.replace(/\s{2,}/g, " ")
		.trim();
}
