import emojiRegex from 'emoji-regex';

const skippedTags = new Set(['code', 'pre', 'script', 'style', 'textarea']);

function wrapEmojiInText(value) {
	const regex = emojiRegex();
	const nodes = [];
	let cursor = 0;
	let match;

	while ((match = regex.exec(value)) !== null) {
		if (match.index > cursor) {
			nodes.push({ type: 'text', value: value.slice(cursor, match.index) });
		}

		nodes.push({
			type: 'element',
			tagName: 'span',
			properties: { className: ['emoji'] },
			children: [{ type: 'text', value: match[0] }],
		});
		cursor = regex.lastIndex;
	}

	if (cursor === 0) {
		return null;
	}

	if (cursor < value.length) {
		nodes.push({ type: 'text', value: value.slice(cursor) });
	}

	return nodes;
}

const wrapEmoji = {
	name: 'wrap-emoji',
	text(node, context) {
		let parent = context.parent(node);
		while (parent) {
			if (parent.type === 'element') {
				const classNames = parent.properties.className;
				if (
					skippedTags.has(parent.tagName) ||
					(Array.isArray(classNames) && classNames.includes('emoji'))
				) {
					return;
				}
			}
			parent = context.parent(parent);
		}

		const replacements = wrapEmojiInText(node.value);
		if (replacements) {
			context.replaceNode(node, replacements);
		}
	},
};

export default wrapEmoji;
