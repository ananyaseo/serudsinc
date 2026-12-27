# Architecture decisions

- Guest assistant records are server-only; verify a hashed session capability before accessing an existing conversation or accepting feedback, so visitors need no account and cannot access one another's records.