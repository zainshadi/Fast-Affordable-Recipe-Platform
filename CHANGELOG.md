# Changelog

## [Unreleased]
### Added
- Filter on the recipe list by maximum preparation time, quickest first.
- Docker and Docker Compose environment.
- Docker check and unit test workflows.
- Dependabot, dependency review and SonarQube project settings.

### Fixed
- GitHub template and CODEOWNERS paths.
- The application did not start because Express was not imported.
- Recipes could be edited or deleted without login or an ownership check.
- Account data and password hashes were written to the log.
- Submission pages failed for visitors who were not logged in.
- An unknown recipe id was not answered with 404.
- The admin password was hard-coded in seedadmin.js.

### Removed
- Unused role list on the registration form.
