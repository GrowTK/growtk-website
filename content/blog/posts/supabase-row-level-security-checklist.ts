import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "supabase-row-level-security-checklist",
  title: "The Supabase row level security checklist for apps built with AI tools",
  seoTitle: "Supabase Row Level Security Checklist (2026)",
  description:
    "A plain English Supabase row level security checklist for apps built with Lovable, Bolt or Cursor: keys, policies, storage, views and how to test your RLS.",
  keyword: "supabase row level security checklist",
  category: "Security",
  published: "2026-12-07",
  author: { name: "Muhammad Anique", role: "Founder, Growtk" },
  intro:
    "If you built your app fast with Lovable, Bolt, Cursor, v0 or ChatGPT on top of Supabase, your database is probably reachable from the open internet by design. Row level security is what decides who can read and change each row. This checklist walks through what to check, in order, and how to prove it works.",
  cover: {
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80",
    alt: "Close up of colorful source code on a dark laptop screen",
  },
  takeaways: [
    "Your anon key is public. RLS is the only thing between it and your data.",
    "Turn on RLS for every table in an exposed schema, then add policies per action.",
    "The service_role key skips RLS, so it never goes near the browser.",
    "Test as a logged out visitor and as a second user, not just as yourself.",
  ],
  sections: [
    {
      id: "why-rls-matters",
      heading: "Why your Supabase database is reachable from the internet",
      blocks: [
        {
          type: "p",
          text: "Supabase gives every project an automatic REST API (PostgREST) on top of your Postgres tables. Your frontend talks to that API directly, using the **anon key** (Supabase now calls the newer version the **publishable key**). That key ships inside your JavaScript bundle. Anyone can open dev tools, copy it, and send their own requests.",
        },
        {
          type: "p",
          text: "That is fine and intended. The anon key is not a secret. It only says \"this request comes from your app\". What stops a stranger from reading every row is **row level security (RLS)**, a Postgres feature where each table carries rules about which rows a given user may see or change.",
        },
        {
          type: "p",
          text: "So when people ask \"is my Supabase database secure?\", the honest answer is: it is exactly as secure as your RLS setup. If RLS is off on a table in the public schema, anyone holding your anon key can read it, and often insert, update or delete rows too. AI app builders usually turn RLS on, but the policies they write are often too loose, and tables added later by hand or by a migration can slip through.",
        },
      ],
    },
    {
      id: "know-your-keys",
      heading: "Step 1: Know which key does what",
      blocks: [
        {
          type: "p",
          text: "Most leaks I see in quickly built apps start with a key in the wrong place. Here is the short version.",
        },
        {
          type: "table",
          head: ["Key", "Who has it", "Bypasses RLS?", "Where it belongs"],
          rows: [
            ["anon / publishable key", "Everyone who loads your site", "No", "Browser and mobile app code"],
            ["User access token (JWT)", "A signed in user, after login", "No, RLS runs as that user", "Sent automatically by supabase-js"],
            ["service_role / secret key", "Only you and your servers", "Yes, fully", "Server code, edge functions, environment variables"],
            ["Database password", "Only you", "Yes, as the postgres role", "Migrations and admin tools, never in app code"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "The service_role key must never reach the browser",
          text: "The service_role (secret) key ignores every policy you write. If it is in a file that starts with **NEXT_PUBLIC_**, **VITE_** or similar, or pasted into a client component, treat it as leaked: rotate it in the Supabase dashboard today, move it to server only code, and search your git history for it. Lovable and Bolt projects sometimes put it in the frontend when a query \"does not work\" with the anon key. That error was RLS doing its job.",
        },
      ],
    },
    {
      id: "enable-rls",
      heading: "Step 2: Turn on RLS for every exposed table",
      blocks: [
        {
          type: "p",
          text: "Every table in a schema the API exposes (by default, **public**) needs RLS enabled. Tables made in the Supabase table editor have it on by default. Tables made with raw SQL in the SQL editor or in a migration do not, unless the SQL says so.",
        },
        {
          type: "p",
          text: "Run this in the SQL editor to list tables in public that still have RLS off:",
        },
        {
          type: "code",
          lang: "sql",
          code: `select schemaname, tablename
from pg_tables
where schemaname = 'public'
  and rowsecurity = false;

-- then, for each table it returns:
alter table public.profiles enable row level security;`,
        },
        {
          type: "p",
          text: "Enabling RLS with no policies blocks all access through the API for anon and logged in users. That is a safe starting point. Your app may break for a moment, which tells you exactly which policies you still need to write.",
        },
      ],
    },
    {
      id: "write-policies",
      heading: "Step 3: Write one policy per action, tied to auth.uid()",
      blocks: [
        {
          type: "p",
          text: "A policy is a rule attached to a table. The function **auth.uid()** returns the id of the user making the request, or null for a logged out visitor. Most user owned data comes down to \"the row's user_id equals auth.uid()\".",
        },
        {
          type: "p",
          text: "Two clauses matter. **USING** filters which existing rows a user can see, update or delete. **WITH CHECK** validates the new version of a row on insert or update. Skip WITH CHECK on an update policy and a user may be able to change user_id to someone else's id and move a row out of their own account into another one.",
        },
        {
          type: "code",
          lang: "sql",
          code: `create policy "Read own notes" on public.notes
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Create own notes" on public.notes
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Update own notes" on public.notes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Delete own notes" on public.notes
  for delete to authenticated
  using ((select auth.uid()) = user_id);`,
        },
        {
          type: "list",
          items: [
            "Write separate policies for select, insert, update and delete instead of one **for all** policy. It is easier to read and to audit.",
            "Add **to authenticated** so logged out visitors are not even considered.",
            "Watch for **using (true)**. On a select policy it means anyone can read every row. AI tools often generate it to make an error go away.",
            "Wrapping **auth.uid()** in a select, as above, lets Postgres run it once per query instead of once per row. Index the user_id column too.",
            "Never base a policy on **user_metadata** in the JWT. Users can edit their own metadata. Use a table you control instead.",
          ],
        },
      ],
    },
    {
      id: "multi-tenant",
      heading: "Step 4: Use a membership table for teams and organizations",
      blocks: [
        {
          type: "p",
          text: "If customers belong to companies or workspaces, \"own rows only\" is not enough. The usual pattern is a **memberships** table (user_id, org_id, role) and an org_id column on every tenant table. A small helper function answers \"is this user in this org?\" so every policy stays short.",
        },
        {
          type: "code",
          lang: "sql",
          code: `create schema if not exists private;

create or replace function private.is_org_member(target_org uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.memberships m
    where m.org_id = target_org
      and m.user_id = (select auth.uid())
  );
$$;

create policy "Members read their org's projects" on public.projects
  for select to authenticated
  using (private.is_org_member(org_id));`,
        },
        {
          type: "p",
          text: "The function is **security definer** so it can read memberships without tripping over the memberships table's own policies (a common cause of \"infinite recursion detected in policy\" errors). It lives in a **private** schema that the API does not expose, so nobody can call it directly. The empty search_path stops anyone from tricking it into using a lookalike table.",
        },
      ],
    },
    {
      id: "hidden-bypasses",
      heading: "Step 5: Close the quiet bypasses: views, functions and storage",
      blocks: [
        {
          type: "p",
          text: "Plenty of apps get the tables right and still leak through a side door. Check these three.",
        },
        {
          type: "h3",
          text: "Views",
        },
        {
          type: "p",
          text: "In Postgres, a view normally runs with the permissions of whoever created it, which in Supabase is usually the postgres role. That role bypasses RLS. A view in the public schema can therefore show every row of a table you thought was locked down. On Postgres 15 and later, create views with **security_invoker** so they respect the caller's policies, or keep them out of exposed schemas.",
        },
        {
          type: "code",
          lang: "sql",
          code: `alter view public.project_summary set (security_invoker = true);`,
        },
        {
          type: "h3",
          text: "Security definer functions",
        },
        {
          type: "p",
          text: "Functions in the public schema can be called by anyone through **/rest/v1/rpc/function_name**. A **security definer** function runs as its owner and skips RLS. If it takes an id as an argument and returns or changes that row without checking auth.uid() inside, it is an open door. Move such functions to a private schema, check the caller inside the function, and revoke execute from anon where it is not needed.",
        },
        {
          type: "h3",
          text: "Storage buckets",
        },
        {
          type: "p",
          text: "Supabase Storage keeps file records in the **storage.objects** table, and access is controlled by RLS policies on that table. A bucket marked **public** lets anyone download any file by its URL. For invoices, IDs, contracts or anything personal, use a private bucket and policies that tie a folder to the user, for example a path that starts with the user's id.",
        },
        {
          type: "code",
          lang: "sql",
          code: `create policy "Users read own files" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'documents'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );`,
        },
      ],
    },
    {
      id: "test-rls",
      heading: "Step 6: Test it like an attacker would",
      blocks: [
        {
          type: "p",
          text: "The SQL editor runs as an admin role, so queries there ignore RLS. Testing while logged into your own app only proves you can see your own data. You need two more angles.",
        },
        {
          type: "steps",
          items: [
            {
              title: "As a logged out visitor",
              text: "Call the REST API with only the anon key, the same thing anyone can do after copying it from your site. Every private table should come back as an empty list or a permission error.",
            },
            {
              title: "As a second user",
              text: "Create a test account, sign in, and copy its access token. Then request rows that belong to your first account, by id. You should get nothing back, and updates or deletes should change zero rows.",
            },
            {
              title: "With writes, not just reads",
              text: "Try an insert with someone else's user_id or org_id, and an update that changes user_id. WITH CHECK should reject both.",
            },
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `# 1. As anyone on the internet (anon / publishable key only)
curl "https://YOUR_PROJECT.supabase.co/rest/v1/profiles?select=*" \\
  -H "apikey: $ANON_KEY"

# 2. As a second signed in user, asking for another user's row
curl "https://YOUR_PROJECT.supabase.co/rest/v1/notes?id=eq.SOME_OTHER_USERS_NOTE_ID" \\
  -H "apikey: $ANON_KEY" \\
  -H "Authorization: Bearer $SECOND_USER_ACCESS_TOKEN"`,
        },
        {
          type: "callout",
          tone: "tip",
          title: "Run the Security Advisor before every launch",
          text: "In the Supabase dashboard, open **Advisors** and run the Security Advisor. Its database linter flags tables in exposed schemas with RLS off, views that bypass RLS, functions with a mutable search_path and similar issues. It will not judge whether a policy is too loose, but it catches the obvious gaps in seconds. See the [database advisors docs](https://supabase.com/docs/guides/database/database-advisors).",
        },
      ],
    },
    {
      id: "full-checklist",
      heading: "The full Supabase RLS checklist",
      blocks: [
        {
          type: "p",
          text: "Copy this into your launch notes and tick each line.",
        },
        {
          type: "list",
          items: [
            "RLS is enabled on every table in public and any other exposed schema.",
            "Every table has explicit policies for the actions the app needs, and nothing more.",
            "No select policy uses **using (true)** on private data.",
            "Every update policy has both USING and WITH CHECK.",
            "Policies use auth.uid() or a membership check, never user_metadata.",
            "The service_role key exists only in server code and environment variables, and has been rotated if it was ever in the frontend.",
            "Views in exposed schemas use security_invoker, or have been moved.",
            "Security definer functions check the caller, set search_path, and live outside public where possible.",
            "Private files live in private buckets with policies on storage.objects.",
            "You have tested as a logged out visitor and as a second user, for reads and writes.",
            "The Security Advisor shows no open errors.",
          ],
        },
        {
          type: "p",
          text: "Supabase's own [row level security guide](https://supabase.com/docs/guides/database/postgres/row-level-security) goes deeper on each policy type. If you would rather have someone read the whole thing for you, a [code audit for AI-built apps](/code-cleanup) covers RLS, keys, storage and the rest of the codebase, with every finding ranked by risk.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Is it safe that my Supabase anon key is visible in the browser?",
      a: "Yes, as long as RLS is enabled and your policies are correct. The anon (publishable) key is meant to be public. It only lets requests reach the API, where RLS decides what each request can do. The service_role key is the one that must stay secret.",
    },
    {
      q: "Does Lovable set up Supabase security for me?",
      a: "Lovable and similar tools usually enable RLS and write starter policies, and Lovable has its own security scan. Treat that as a first draft. Generated policies can be too broad (for example using (true)), and tables or functions added later may not be covered. Run the tests in this checklist yourself.",
    },
    {
      q: "Why does my query return an empty list instead of an error?",
      a: "That is how RLS behaves on reads. Rows the user is not allowed to see are filtered out, so the result is simply empty. It usually means a select policy is missing or does not match the logged in user. Do not fix it by switching to the service_role key.",
    },
    {
      q: "Can I check if my Supabase database is secure without writing SQL?",
      a: "Partly. The Security Advisor in the dashboard flags tables with RLS off and other common issues, and the curl test with only your anon key needs no SQL. Judging whether each policy is tight enough does mean reading the policies, which is where an outside review helps.",
    },
    {
      q: "Does RLS slow down my app?",
      a: "It adds a check to every query, which is usually small. Keep it fast by indexing the columns your policies filter on (user_id, org_id) and wrapping auth.uid() in a select so it runs once per query.",
    },
  ],
  cta: {
    title: "Not sure your Supabase app is locked down?",
    body: "Growtk reads your code and database setup end to end, checks every table, policy, key and bucket, and gives you a written list of issues ranked by risk, with fixes.",
    label: "Get a code audit",
    href: "/code-cleanup",
  },
  related: [
    { label: "Code audit for AI-built apps", href: "/code-cleanup" },
    { label: "How Growtk handles security", href: "/security" },
  ],
};
