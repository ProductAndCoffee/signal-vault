---
title: "Amazon EC2 Dedicated Hosts: Pricing and Configuration"
url: "https://aws.amazon.com/ec2/dedicated-hosts/pricing/"
date: "2026-11-04"
topic: "finance"
tags:
  - "aws"
  - "ec2"
  - "dedicated-hosts"
  - "cloud-pricing"
provider: "gpt-6-luna"
---

# Amazon EC2 Dedicated Hosts: Pricing and Configuration

> EC2 Dedicated Hosts offer flexible capacity configurations and three pricing models, with additional charges for Amazon-provided Windows Server AMIs.

## Summary

EC2 Dedicated Hosts let customers run supported instance sizes—and, on select Nitro-based families, different instance types from the same family—within a host’s physical core capacity. Customers can pay On-Demand, purchase reservations with different upfront-payment options, or use Savings Plans; the page advertises discounts of up to 70% for reservations and up to 72% for Savings Plans. Bringing eligible Windows Server or SQL Server licenses incurs no additional software charge, while Amazon-provided Windows Server AMIs cost $0.046 per vCPU-hour, separately from host charges. Special terms apply to EC2 Mac billing, large-memory u-series hosts, and Windows instance-hour billing.

## Key Insights

- Select Nitro-powered Dedicated Host families support mixed instance sizes within the same family, up to the host’s physical core capacity.
- On-Demand billing has a 60-second minimum, but EC2 Mac hosts require a 24-hour minimum allocation and billing period.
- Reservations require payment for every hour of the selected term, whether instances are running or not; Savings Plans offer a more flexible discount model.

## Notable Opinions

- AWS presents On-Demand pricing as a way to scale without long-term commitments, while reservations and Savings Plans are positioned as ways to reduce costs.
- AWS advises customers to consult an accountant when deciding whether Dedicated Hosts should be treated as an operating or capital expense.

## Highlights

- Reservations can provide up to 70% off On-Demand pricing, while Savings Plans advertise savings of up to 72% on AWS compute usage.
- Amazon-provided Windows Server AMIs cost $0.046 per hour per vCPU, in addition to the Dedicated Host charge.

