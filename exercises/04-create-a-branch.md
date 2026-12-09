# Exercise 04: Try a branch

## Objective

Create a separate line of work, make a change on it, and compare it with the default branch.

## Before you start

- Complete [Exercise 02: Make your first commit](02-first-commit.md).
- Read [Understanding how Git works](../docs/02-understanding-git.md).

## Steps

1. Open your practice repository and use the branch selector near the top of the file list.
2. Enter `add-about-section` and choose the option to create a branch with that name.
3. Confirm that the branch selector now shows `add-about-section`.
4. Open `index.html`, edit it, and add an **About this project** section with one short paragraph. Keep the HTML structure valid.
5. Commit the change to `add-about-section`.
6. Switch back to the default branch and open `index.html` again. Notice that your new section is not there.
7. Switch to `add-about-section`. Confirm that the section is present on that branch.

## Expected outcome

The new section exists on your branch, while the default branch remains unchanged.

## Check your work

- You can see both branch names in the branch selector.
- The commit appears in the branch's history.
- Comparing the two versions shows the section only on `add-about-section`.

## Think about it

How does a branch let you prepare a change without immediately changing the default version of your project?
