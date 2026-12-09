# Exercise 06: Understand a merge conflict

## Objective

Create two different edits to the same line, see why GitHub cannot choose between them, and resolve the conflict in your practice repository.

## Before you start

- Complete [Exercise 04: Try a branch](04-create-a-branch.md).
- Read about merging in [Understanding how Git works](../docs/02-understanding-git.md).
- Use only your practice repository. This exercise intentionally creates competing versions of one line.

## Steps

1. On the default branch, open `README.md` and find the first sentence that describes the project. Note its wording.
2. Create a branch named `readme-version-a`. On that branch, replace the sentence with: `Hello World is my first Git and GitHub practice project.` Commit the change.
3. Return to the default branch and create another branch named `readme-version-b`.
4. On `readme-version-b`, replace that same original sentence with: `Hello World is where I am learning to build software.` Commit the change.
5. Open a pull request from `readme-version-a` into the default branch and merge it in your practice repository.
6. Open a second pull request from `readme-version-b` into the default branch. GitHub should show that the same line changed in both branches.
7. Select **Resolve conflicts** if GitHub offers it. In the conflict editor, choose or combine the two sentences into one that represents your project. Remove all `<<<<<<<`, `=======`, and `>>>>>>>` markers.
8. Mark the conflict resolved, commit the resolution, and complete the pull request.

If GitHub does not offer its browser conflict editor, compare both versions and edit `README.md` on a new branch so it contains the sentence you want to keep. Open a pull request for that resolution instead.

## Expected outcome

The final README contains one clear description, and the conflicting pull request is resolved and merged.

## Check your work

- No conflict markers remain in `README.md`.
- The default branch contains the final description you chose.
- The merged pull requests explain how the competing edits were resolved.

## Think about it

Why does Git need you to decide which meaning to keep when two people edit the same line differently?
