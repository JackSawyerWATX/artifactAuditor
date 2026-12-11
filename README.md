# Artifact Auditor

Artifact Auditor is a JavaScript demo for tracking museum artifacts. Run it with Node.js to see how artifact records are looked up, updated, and summarized.

## Table of Contents

- [Introduction](#artifact-auditor)
- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Security](#security)
- [How to Contribute?](#how-to-contribute)
- [What's Next?](#whats-next)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Author](#author)

## About

The demo starts with two sample artifacts. Each record contains a title, category, curator ID and name, gallery history, tags, and a display flag. The script demonstrates how to work with nested JavaScript objects and arrays using a museum collection as the example.

## Features

| Function | Behavior |
| --- | --- |
| `getArtifactTitle(id)` | Looks up an artifact title by ID. |
| `addTag(id, tag)` | Adds a tag if it is new to the artifact. |
| `moveArtifact(id, gallery, year)` | Appends a gallery and year to the location history. |
| `toggleDisplayStatus(id)` | Flips the artifact's display flag. |
| `updateCurator(id, name)` | Changes the curator's name and retains the curator ID. |
| `buildSummary(id)` | Formats the artifact's title, category, curator, current gallery, and display status. |

For a missing artifact ID, the two lookup functions return `Artifact not found` and the four update functions skip the operation.

## Tech Stack

- **JavaScript** for the data model, collection operations, and console output
- **Node.js** to run the script locally
- Built-in language and runtime features only

## Architecture

The script keeps artifact records in a single in-memory object keyed by ID. The helper functions read or update those records directly. When building a summary, the script treats the last entry in an artifact's location history as its current gallery. Top-level demo calls run in sequence and print the results to the console. Each run starts with the original sample records.

## Project Structure

```text
.
|-- README.md   Project documentation
`-- script.js   Sample data, collection functions, and demo calls
```

## Getting Started

Install Node.js, then open a terminal in the project directory and run:

```sh
node script.js
```

The output shows artifact lookups, a tag addition, a gallery move, a display status change, and a curator update. It ends with a summary for artifact `101`.

## Configuration

The sample records are defined in the `collection` object at the top of `script.js`. Edit that object to change the sample data. Give each artifact at least one location entry so the summary can display a current gallery. If you change an artifact ID, update the corresponding demo calls. The script requires zero environment variables or configuration files.

## Security

The demo uses hardcoded sample data and prints record details to the local console. It makes zero network requests and stores updates only in process memory. Use sample records when sharing console output.

## How to Contribute?

1. Fork the repository and create a branch for your change.
2. Update the script or documentation.
3. Run `node script.js` and verify the affected behavior in the console.
4. Open a pull request with a short description of the change and how you verified it.

## What's Next?

Possible extensions include:

- Add automated tests for artifact lookups and updates.
- Add filters for category, tag, and display status.
- Save collection changes between runs with a local JSON file.

## License

A license has yet to be specified in this repository.

## Acknowledgements

The sample collection draws on the Indiana Jones films for its artifacts and character names.

## Author

[Jack Sawyer](https://github.com/JackSawyerWATX)
