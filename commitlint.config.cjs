// Padrao Conventional Commits Oryum (ver docs/VERSOES-E-RELEASE.md).
// Enforcement barato: titulo do PR validado no CI (squash = titulo do PR).
// Hook local opcional: npx commitlint --edit $1 (sem obrigar instalacao).
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', ["feat", "fix", "perf", "refactor", "docs", "style", "test", "build", "ci", "chore", "revert", "ux"]],
    'scope-enum': [1, 'always', ["app", "api", "web", "mobile", "infra", "ux", "ci", "docs", "deps"]],
    'subject-case': [0],
    'header-max-length': [1, 'always', 100],
  },
};
