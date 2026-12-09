# Exercise 07: Publish your website

## Objective

Publish your practice copy as a static website with GitHub Pages, then confirm that the page is available at its site address.

## Before you start

- Complete [Exercise 01: Create your first repository](01-first-repository.md).
- Read [Understanding repository settings](../docs/07-understanding-repository-settings.md).
- Make sure your copy contains `index.html`, `style.css`, and `script.js` on its default branch.

## Before publishing

GitHub Pages sites are publicly available on supported plans. Do not publish a repository if it contains private information. For this exercise, use your template copy and check its visibility and Pages settings before saving.

## Steps

1. Open your practice repository and select **Settings**.
2. In the sidebar, open **Pages** under **Code and automation**.
3. Under **Build and deployment**, choose **Deploy from a branch** as the source.
4. Select your default branch and the `/ (root)` folder, then select **Save**.
5. Wait for GitHub to finish building the site. Refresh the Pages settings page if needed to find the published URL.
6. Open the URL in a new tab. Confirm that the page loads and its styles and button interaction work.
7. If the page does not appear, check the Actions tab for the Pages build status and compare the selected branch and folder with where `index.html` lives.

## Expected outcome

Your practice site's published URL displays the Hello World landing page. GitHub Pages rebuilds the site when you commit updates to the selected branch and folder.

## Check your work

- The Pages settings show a successful deployment and the site address.
- The published page shows the lesson path and practice exercises.
- Refreshing the page preserves your lesson checkmarks in the same browser.

## Optional cleanup

If you no longer want the practice site online, return to Settings → Pages and change the publishing source. Keep or delete your practice repository according to your own needs.
