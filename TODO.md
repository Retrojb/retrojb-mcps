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
- [ ] Interactive card to take an onClick prop. 

#### Net new components
##### Complete:
- [X] File Upload 0.3.0
- [x] Header - flexible composite component 0.3.0
- [X] Key Information 0.3.0
- [X] Menu 0.3.0
- [x] Progress Loader 0.2.0
- [x] Radio & Radio Group
- [x] Segmented Controller
- [X] Skeleton Loader 0.3.0
- [x] Tab & Tab Group
- [x] Toggle
- [x] Typography

###### Slated:
- [ ] InLine Loader
- [X] Ranking - 0.4.0
- [X] Rating - 0.4.0
- [ ] Footer - flexible composite component
- [ ] Image Picker
- [ ] Date Input
- [X] Number Input 0.4.0
- [X] TextArea
- [ ] Calendar / Month Grid
- [ ] PresenceIndicator
- [X] Tooltip 0.4.0
- [ ] Pagination
- [ ] Slider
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
- [ ] text body md should be the default text size. 
    - [ ] Small should only be used for reference or compact view
- [ ] Fix colors (Allow base hex and make accessible scale)
- [x] Avatar 
    - [x] sizes increased
    - [x] magnified
    - [x] example using it to open a user menu
    - [x] image upload support
    - [x] default elevation on
- [ ] Chip, 
    - [ ] make a larger version
    - [ ] Increase padding by 2px all around
    - [ ] should be shaped more like a pill on the ends
- [ ] KeyInfo
    - [ ] update text size to md
- [ ] Table
    - [ ] adjustable columns
    - [ ] collapabse in row
    - [ ] fix sort icons with library icons
    - [ ] validate the cells can take childern 
    - [ ] add pagination to the example
- [ ] Combobox
    - [ ] the dropdown menu should be equal to the combobox input 
- [ ] SegmentedController
    - [ ] should have a pill shape for end caps and selector. 
    - [ ] 
 - Slider: no wrap from 360° back to 0°, no vertical orientation, and no tick marks.
  - Banner: only one sticky banner works at a time, because two would both write the same height variable.
  - PresenceIndicator: a status change isn't announced. An app that wants "Ada joined" read out should announce it itself.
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
