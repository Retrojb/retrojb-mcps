# Working TODO list

**Updated:** 10/19/2026

---

## Root

- [ ] Manually configure Prettier
  - [ ] Update IDE to lint on save
- [ ] reconfigure eslint
- [ ] security scanning
- [ ] deployment for web app

### Documentation:

- [ ] Start writing base design system documentation
- [ ] Write base component TSDoc
- [ ] Ensure that documentation has an author and update

### Agents:

- [ ] Add TSDoc Agent
- [ ] continue writing workflows for components

---

## Packages

### Components:

- [ ] build out foundationals
- [ ] clean up parts
- [ ] export to Figma
- [X] write unit test and vr testing suites

#### Net new components
##### Complete:
- [X] File Upload
- [x] Header - flexible composite component
- [X] Key Information
- [X] Menu 
- [x] Progress Loader
- [x] Radio & Radio Group
- [x] Segmented Controller
- [X] Skeleton Loader
- [x] Tab & Tab Group
- [x] Toggle
- [x] Typography

###### Slated:
- [ ] InLine Loader
- [ ] Ranking - 
- [ ] Rating
- [ ] Footer - flexible composite component
- [ ] Image Picker
- [ ] Date Input
- [ ] Number Input
- [ ] TextArea
- [ ] Calendar / Month Grid
- [ ] PresenceIndicator
- [ ] Tooltip
- [ ] Spinner
- [ ] Empty State 
- [ ] 404 State
- [ ] Banner (native and browser)
- [ ] RTE Icon Set
- [ ] Toolbar and Util bar

### Styling:

- [ ] Determine background colors
  - [ ] Apply in Storybook
  - [x] Theme toggle in Storybook
- [ ] extend design tokens
- [x] semantic and component tokens.
- [ ] ensure responsive layout
- [ ] Fix colors (Allow base hex and make accessible scale)

### Documentation:

- [ ] Work on WCAG scanner
- [ ] write component docs

---

## Apps

### Storybook

#### Base

- [ ] Base container for story
- [ ] theme toggle
- [ ] make sure auto docs are at least being generated for components

### Components

- [ ] Update examples to be more realistic

npm run changeset:version  
npx run publish
