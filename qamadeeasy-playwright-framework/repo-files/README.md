# Files for the top of your repository (Part 6)

Copy everything in this folder, including the hidden `.github` folder, `.gitignore` and
`.gitattributes`, into the top folder of your repository, next to the framework and the shop:

```
qa-framework
├── .github/workflows/          ← from here
├── ci-examples/                ← from here
├── .gitignore, .gitattributes  ← from here
├── qamadeeasy-playwright-framework
└── qamadeeasy-shop
```

| File | Part 6 chapter |
| --- | --- |
| `.github/workflows/playwright.yml` | 6: tests on every push and pull request |
| `.github/workflows/nightly.yml` | 7 and 8: nightly run, matrix, shards, merged report |
| `.github/workflows/docker.yml` | 10: tests in containers |
| `.github/workflows/snapshots.yml` | 10: update visual baselines |
| `.github/workflows/bdd.yml` | Part 7, chapter 9: BDD scenarios |
| `ci-examples/Jenkinsfile`, `ci-examples/azure-pipelines.yml` | 11: Jenkins (run for the guide) and Azure DevOps (not run) |

In Windows File Explorer, turn on **View → Show → Hidden items** to see `.github`.
