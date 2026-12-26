# TaskFlow MERN – Security Review

## CodeZero Activity 2: Backend API Security Audit

**Objective:** Review backend validation, error handling, HTTP status codes, and security practices.

**Tool used:** CodeZero AI IDE

### Findings

1. PATCH requests need stricter field validation.
2. Search input should escape regular-expression characters.
3. POST requests need stronger description and due-date validation.
4. Empty PATCH requests should be rejected.
5. Error middleware should avoid exposing internal error details.
6. Query parameters need type and length validation.
7. MongoDB CastErrors should provide field-specific messages.
8. Production configuration needs security headers and rate limiting.
9. Status and priority fields should be required in the database schema.

### CodeZero contribution

CodeZero inspected the backend routes, controllers, Mongoose model, and error middleware. It identified potential security and reliability improvements and provided recommendations without modifying project files.

### Independent verification

The findings will be checked against the backend source code and tested using valid and invalid API requests before implementation.

### Outcome

A list of backend security and validation improvements was identified for the next development stage.