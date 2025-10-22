# Backend README

Written by Rahul M — project for internship assignment.

## Quick commands
PS> npm run dev
PS> npm run seed
PS> npm run test

## Notes
- Uses SQLite by default. For Postgres, set DATABASE_URL accordingly in .env.
- To switch to S3 storage, set STORAGE_MODE=s3 and implement AWS/S3 envs (described in main README).
- TODO: Add worker queue for heavy exports (future improvement).
