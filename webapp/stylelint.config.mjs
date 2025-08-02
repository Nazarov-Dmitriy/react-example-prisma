export default {
    extends: ['stylelint-config-standard', 'stylelint-config-css-modules', 'stylelint-prettier/recommended'],
    rules: {
        'at-rule-no-unknown': [true, { ignoreAtRules: ['theme', 'apply', 'reference'] }],
        'at-rule-no-deprecated': [true, { ignoreAtRules: ['apply'] }],
    },
}
