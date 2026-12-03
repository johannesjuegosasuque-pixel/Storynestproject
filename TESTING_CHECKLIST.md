# StoryNest — Testing Checklist

## Story library
- [ ] Total collection shows 120 stories.
- [ ] English filter shows 20 stories.
- [ ] Bisaya filter shows 20 stories.
- [ ] Tagalog filter shows 20 stories.
- [ ] All Languages shows all 120 stories.
- [ ] Search finds a title and a keyword from a summary.
- [ ] Genre filter changes the visible stories.
- [ ] Combined search and filters work together.
- [ ] Empty search results show a helpful empty state.
- [ ] Show all stories resets filters.

## Reader
- [ ] Every Read story button opens the matching title and content.
- [ ] Close button closes the reader.
- [ ] Clicking outside the reader closes it.
- [ ] A− decreases reading text size.
- [ ] A+ increases reading text size.
- [ ] Reader text remains readable on mobile.

## Favorites and read status
- [ ] Heart button saves a story.
- [ ] Heart button removes a saved story.
- [ ] Saved tab shows only favorite stories.
- [ ] Opening a story marks it as read.
- [ ] Read tab shows opened stories.
- [ ] Refreshing the browser keeps favorites and read status on that browser/device.

## Theme and responsive layout
- [ ] Theme button changes the page appearance.
- [ ] Navigation links scroll to the right sections.
- [ ] Explore stories button moves to the library.
- [ ] Test desktop around 1366px.
- [ ] Test tablet around 768px.
- [ ] Test mobile around 375px.
- [ ] No horizontal overflow.
- [ ] Images load and alt text is meaningful.

## Build
- [ ] Run `npm install`.
- [ ] Run `npm run dev`.
- [ ] Run `npm run build`.
- [ ] Check browser console for blocking errors.
- [ ] Record any real issue found and show how it was fixed in the development video.


## Account screens
- [ ] Sign up with a new email and matching password
- [ ] Try signing up again with the same email (should show an error)
- [ ] Log in with the registered email and password
- [ ] Try an incorrect password (should show an error)
- [ ] Open Forgot password and check a registered email
- [ ] Log out and confirm the login page appears again
