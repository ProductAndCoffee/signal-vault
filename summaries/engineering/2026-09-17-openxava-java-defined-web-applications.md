---
title: "OpenXava: Java-Defined Web Applications"
url: "https://www.openxava.org/"
date: "2026-09-17"
topic: "engineering"
tags:
  - "java"
  - "web-framework"
  - "low-code"
  - "spring-boot"
  - "ai-development"
provider: "gpt-6-luna"
---

# OpenXava: Java-Defined Web Applications

> OpenXava generates production-ready web applications from Java domain classes, providing UI, persistence, and built-in features without a separate frontend.

## Summary

OpenXava presents a framework for building web applications by defining data structures and business logic in annotated Java classes, while the framework supplies persistence and the user interface. It is based on Spring Boot, Jakarta EE, Hibernate, and modern Java, and offers production features such as editable lists, reports, imports and exports, responsive detail views, multilingual support, and hot code reload. The framework also includes natural-language AI chat and supports customization through actions, controllers, editors, and custom HTML or JavaScript. The article emphasizes reduced code and maintenance, with a quick-start Maven command for creating and running a project.

## Key Insights

- A declarative Java model can generate both application UI and persistence, reducing the amount of code developers need to write and maintain.
- OpenXava combines a server-generated interface with browser-side fragment updates, avoiding a separate JavaScript frontend build.
- The framework offers a broad set of built-in application capabilities while allowing developers to customize or replace standard behavior.
- Its included AI chat, agent guidance files, and hot reload are presented as ways to accelerate AI-assisted development and user interaction.

## Notable Opinions

- The article argues that less generated code reduces review effort, bugs, technical debt, and AI development costs.
- It positions Java-based, version-controlled code as more flexible and reviewable than visual low-code tools.

## Highlights

- “An invoicing application is 4 Java classes, not dozens of files.”
- OpenXava's interface is generated in Java and updated in the browser without React, Angular, or a JavaScript build.
- A new project can be started with a Maven archetype and run locally with `mvn spring-boot:run`.

