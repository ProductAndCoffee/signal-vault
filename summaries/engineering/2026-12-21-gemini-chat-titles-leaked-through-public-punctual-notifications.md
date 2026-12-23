---
title: "Gemini Chat Titles Leaked Through Public Punctual Notifications"
url: "https://paul.koeck.dev/writeups/gemini-chat-titles"
date: "2026-12-21"
topic: "engineering"
tags:
  - "gemini"
  - "privacy"
  - "security"
  - "idor"
  - "notifications"
provider: "gpt-6-luna"
---

# Gemini Chat Titles Leaked Through Public Punctual Notifications

> A misconfigured Gemini notification feed exposed chat titles, IDs, and stable pseudonymous user identifiers to signed-out listeners.

## Summary

A researcher found that Gemini’s Punctual notification feed accepted watches without the user scope, allowing signed-out listeners to receive chat update events across accounts. Events included conversation titles, chat and turn IDs, status, and a stable pseudonymous identifier, but not full prompts or replies. Google marked the issue fixed, and a later signed-out test received no conversation events, though the researcher notes that a robust regression test should also verify that the chat owner still receives updates.

## Key Insights

- Including a user ID in an event path does not enforce privacy when the event owner is configured as public.
- The feed exposed sensitive contextual information through chat titles and stable pseudonymous identifiers, even without revealing full conversations.
- A signed-out client could confirm that no unauthorized events arrived, but testing the owner’s browser was also necessary to verify notifications still worked correctly.

## Notable Opinions

- The author argues that access-control testing should check not only who is denied an event, but also whether the authorized owner still receives it.
- The author emphasizes that chat titles can reveal meaningful personal context even when the underlying conversation is inaccessible.

## Highlights

- “My user ID was part of the path Punctual used to match events. It didn’t make those events private.”
- The researcher could observe cross-account chat titles and identifiers without signing in or selecting a target account.
- After Google’s fix, the watch was still accepted, but no conversation events arrived.

