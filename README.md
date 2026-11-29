# Estudiar

**Estudiar** is a study buddy network for students. Members log their study sessions, share what they are studying on a feed, join group study sessions and track their weekly hours on a personal dashboard.

This is an individual project for **IMS566 Advanced Web Design Development and Content Management**. It is a front-end prototype: there is no backend or database, and all data is either hardcoded sample data or saved in the browser.

- **Live website:** https://viakokuo.github.io/Estudiar_V2/
- **Repository:** https://github.com/viakokuo/Estudiar_V2

## Features

- **Login and sign up** with simulated authentication, clear error messages (empty fields, wrong credentials, taken username, weak password) and a show/hide password toggle
- **Consistent, responsive navigation bar** on every page, with an account menu and log out
- **Clickable notifications:** a bell with a yellow unread count, unread dots, links to the relevant page, and "Mark all as read"
- **Personal dashboard** with weekly stats (hours, sessions, active days, groups joined), a weekly goal bar, who is studying now and upcoming group sessions
  - New accounts start with an empty dashboard
  - **Log a study session** (subject, day, minutes) and the stats, goal bar and chart update straight away
  - **Add your own subject** by typing it, in addition to the built-in list
  - **Join or leave** upcoming group sessions
- **Interactive chart** (Chart.js) that switches between hours per day (stacked bar) and share per subject (doughnut), with hover tooltips. The chart is calculated from the sessions logged, so it is never random.
- **Study feed** (cards): subject filter chips, search, like button and a form to post your own update
- **Members page** (table): search, sortable columns, a sort menu and a "studying now" status. On phones the table turns into cards.
- **Protected pages:** visiting any page without logging in sends you back to the login page
- **Footer and page metadata** (title, description, author and keywords) on every page

## How to test the login

Use the test account, which comes with a full sample week of data:

| Username | Password |
|----------|----------|
| `hisham` | `estudiar123` |

You can also open the **Sign up** tab, create your own account and log in with it. A new account starts with an empty dashboard, so log a study session to see the stats and chart fill in. New accounts are saved in the browser's `localStorage`, so they only exist in that browser.

To check error handling, try an empty form, a wrong password or a username that does not exist.

## Frameworks and libraries used

- [Bootstrap 5.3](https://getbootstrap.com/) for layout, grid, navbar and dropdowns
- [Chart.js 4.4](https://www.chartjs.org/) for the dashboard chart
- [Google Fonts](https://fonts.google.com/): Bricolage Grotesque and DM Sans
- Plain HTML, CSS and JavaScript (no build step)

## Project structure

```
Estudiar_V2/
├── index.html        Login and sign up
├── dashboard.html    Dashboard with chart and session log
├── feed.html         Study feed (cards)
├── members.html      Members (table)
├── css/
│   └── style.css     Theme colours and all custom styles
├── js/
│   ├── auth.js       Simulated login, sign up and session helpers
│   ├── layout.js     Shared navbar, notifications and footer
│   ├── data.js       Sample data and subject helpers
│   ├── dashboard.js  Dashboard stats, chart, session log and group sessions
│   ├── feed.js       Feed filters, search, likes and new posts
│   └── members.js    Members search and sorting
└── README.md
```

## Run it locally

Download or clone the repository and open `index.html` in Google Chrome. No server or installation is needed.

An internet connection is needed because Bootstrap, Chart.js and the fonts load from a CDN.

## Notes

- Best viewed in Google Chrome on desktop or mobile.
- Data is simulated. Accounts, posts, logged sessions, joined groups and read notifications are saved in `localStorage`, so they are per browser and are not shared between devices.
- The theme colours are defined as CSS variables at the top of `css/style.css`.
