# SQL Table Schema
Because my tables are stored on supabase, i figured the easiest way for you to be able to see the schema was through a readme outlining it. 

## Table 1 - users

Since this is a simple project, there is no password authentication.
user is a unique constraint

| Column | Type |
| --- | --- |
| id | integer, primary key |
| user | text, unique |

## Table 2 - templates

user+name cols are the primary key.

| Column | Type |
| --- | --- |
| account | text |
| name | text |
| exercises | json |

## Table 3 - sets

| Column | Type |
| --- | --- |
| id | integer, primary key |
| user | text |
| exercise | text |
| completion | timestamp |
| set | integer |
| reps | integer |
| weight | numeric |

