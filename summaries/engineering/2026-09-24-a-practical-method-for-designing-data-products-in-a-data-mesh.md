---
title: "A Practical Method for Designing Data Products in a Data Mesh"
url: "https://martinfowler.com/articles/designing-data-products.html"
date: "2026-09-24"
topic: "engineering"
tags:
  - "data-mesh"
  - "data-products"
  - "data-architecture"
  - "domain-ownership"
  - "slo"
provider: "gpt-6-luna"
---

# A Practical Method for Designing Data Products in a Data Mesh

> Start data-product design from real use cases, define cohesive units and clear ownership, then operationalize them with SLOs and reusable platform patterns.

## Summary

The article presents a workshop-based method for identifying data products by working backward from user use cases, checking that each product expresses a cohesive, independently valuable information concept, and generalizing the portfolio across several use cases. It defines data products as self-contained, analytical, composable offerings with properties such as discoverability, understandable documentation, trustworthiness, native access, interoperability, and security, while distinguishing them from dashboards, reports, warehouses, and raw event streams. Teams should assign each product to one domain, define SLOs that shape implementation, and keep products small enough to serve a clear purpose. For implementation, the author recommends reusable blueprints, self-service platform “paved roads,” independent product repositories and pipelines, and automated governance.

## Key Insights

- Design from a concrete consumer or system use case rather than beginning with available data sources; this gives teams a clear goal and limits over-design.
- A data product should be a cohesive, independently valuable analytical unit—typically one denormalized table for structured data or one dataset for other formats.
- Overlaying several use cases helps reveal reusable products; the article recommends mapping up to about five use cases before diminishing returns set in.
- Clear SLOs, single-domain ownership, reusable platform patterns, and automated governance support reliable implementation and interoperability.

## Notable Opinions

- The author argues that a narrow, specific definition of data products makes them more useful and enables reusable blueprints, while conflating them with applications or broader enterprise data problems dilutes the concept.
- Early in a data-mesh journey, one small cohesive team should build the products needed for a use case; teams can split along domain lines later as cognitive load grows.
- The author considers “data as a product” the most important data-mesh pillar to prioritize because it creates a foundation for the others.

## Highlights

- “If you find it difficult to describe a data product in one or two simple sentences, it’s likely not well-defined.”
- A data product is “the smallest valuable unit of analytical data” packaged to deliver meaningful business value.
- For structured data, a product is usually one denormalized table; anything larger may be trying to do too much.
- The platform should provide an easy, compliant, self-service “paved road” so product teams can focus on business value.

