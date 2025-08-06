import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import globals from 'globals';

export default [
	js.configs.recommended,
	...tseslint.configs.recommended,
	{
		files: ['**/*.ts', '**/*.tsx'],
		languageOptions: {
			parser: tseslint.parser,
			parserOptions: {
				ecmaVersion: 'latest',
				sourceType: 'module',
				ecmaFeatures: {
					jsx: true,
				},
			},
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
		plugins: {
			react,
			prettier,
		},
		rules: {
			'prettier/prettier': 'error',
			'react/react-in-jsx-scope': 'off', // не требуется для React 17+
			'react/prop-types': 'off', // если не используешь PropTypes
		},
		settings: {
			react: {
				version: 'detect',
			},
		},
	},
];
