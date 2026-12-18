---
title: "A 13-Step Guide to Developing and Validating Clinical Prediction Models"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11369751/"
date: "2026-12-18"
topic: "science"
tags:
  - "clinical-prediction"
  - "prognostic-models"
  - "validation"
  - "health-research"
provider: "gpt-6-luna"
---

# A 13-Step Guide to Developing and Validating Clinical Prediction Models

> Reliable clinical prediction models require clear goals, adequate data, careful modelling, and rigorous validation of both accuracy and clinical usefulness.

## Summary

The article offers a 13-step guide to developing and evaluating models that predict future health outcomes, illustrated with a multiple sclerosis relapse example and accompanied by R code. It emphasizes defining the target population, outcome, setting, users, and decisions; choosing appropriate data and predictors; planning for sample size and missing data; and selecting modelling methods that limit overfitting. Model evaluation should assess both discrimination and calibration using suitable internal validation, followed by external validation and consideration of clinical usefulness.

## Key Insights

- Model design should begin with a clearly specified intended use, since the target population, outcome, setting, users, and decisions shape predictor selection and evaluation.
- Overfitting can make apparent performance misleading; adequate sample size, penalisation where appropriate, and robust internal validation help estimate performance more honestly.
- Prediction performance requires assessing both discrimination and calibration, and a model that performs well statistically may still need evaluation for clinical usefulness and generalisability.
- Avoid information-losing categorisation and data-driven variable selection; plan how to handle missing data and validate the entire model-development process.

## Notable Opinions

- The authors advise against univariable and stepwise predictor-selection methods because they can produce biased estimates and weaker predictive performance.
- Bootstrapping is recommended over a simple random split for internal validation because it generally provides more stable, less biased estimates.
- Clinical prediction modelling should be interdisciplinary, involving clinical and methodological expertise as well as intended users and people with lived experience.

## Highlights

- A model can have good discrimination but poor calibration—or good calibration but poor discrimination—so both dimensions must be assessed.
- “Overfitting leads to optimism”: strong performance on development data may fail to carry over to new patients.
- Categorising continuous outcomes or predictors can discard information, while choosing cut-offs after exploring the data can reduce performance in new settings.

