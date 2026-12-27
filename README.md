# Makers Adda · makerspace portal

Portfolio snapshot of the [Param team project](https://github.com/iria-param/makersadda-platorm). The static pages cover authentication, maker profiles, events and project dashboards.

## Local preview

1. Copy `js/config.example.js` to `js/config.js`.
2. Enter the URL and browser publishable key of your own Supabase project. Keep privileged keys on the server. Browser configuration is visible to visitors.
3. Run `python -m http.server 8000 --bind 127.0.0.1` from this directory, then open [the home page](http://127.0.0.1:8000/).

Live features need a compatible Supabase database, authentication and access policies. The team's service configuration and data are excluded. The local configuration file is ignored by Git.
