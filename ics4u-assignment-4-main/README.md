# 🟪 Assignment 4 - React Router

## 🎯 Purpose

- Building reusable React components (Header, Footer)
- Working with routing and nested/dynamic routes
- Fetching and displaying data from external APIs
- Using custom hooks
- Organizing application views and structure
- Handling search functionality, pagination and rate limiting
- Designing a full multi-page web application

## 📦 Project Structure

The starter code contains the following:

- 🚫 `/.devcontainer`
- 🚫 `/.scripts`
- 🚫 `/.vscode`
- 🛠️ `/src/components`
- 🛠️ `/src/constants`
- 🚫 `/src/hooks`
- 🛠️ `/src/layouts`
- 🛠️ `/src/types`
- 🛠️ `/src/utils`
- 🛠️ `/src/views`
- 🛠️ `/src/App.tsx`
- 🚫 `/src/main.tsx`
- 🚫 `/.gitignore`
- 🔎 `/README.md`
- 🚫 `/biome.json`
- 🔎 `/cspell.json`
- 🚫 `/index.html`
- 🚫 `/package-lock.json`
- 🚫 `/package.json`
- 🚫 `/tsconfig.json`

**Legend:**

- 🔎 = content should be viewed
- 🛠️ = content requires modification
- 🚫 = content must **not** be edited

## 🧪 Demo

A working [demo](https://mr-qayum.github.io/ics4u-assignment-4/) has been provided

## ☑️ Task

1. Create a `.env` file in the root folder of this project and add your TMDB API key to the `VITE_TMDB_API_KEY` environment variable
2. Modify the `HomeView.tsx` file to look similar to the demo
3. Create a Header component with the appropriate navigation links
4. Create a Footer component that links to your GitHub repo (mandatory) and LinkedIn profile (optional)
5. The following views **must** be created:
   - MoviesView – shows movies by TMDB’s 4 movie list categories (e.g. [now playing](https://developer.themoviedb.org/reference/movie-now-playing-list))
   - TrendingView – shows trending [movies](https://developer.themoviedb.org/reference/trending-movies) and [tv](https://developer.themoviedb.org/reference/trending-tv) shows by day and week
   - GenreView – shows [movies](https://developer.themoviedb.org/reference/discover-movie) and [tv](https://developer.themoviedb.org/reference/discover-tv) shows by genre; use the with_genres query

     | Movies Genre | ID    | Television Genre   | ID    |
     | ------------ | ----- | ------------------ | ----- |
     | Action       | 28    | Action & Adventure | 10759 |
     | Adventure    | 12    | Drama              | 18    |
     | Animation    | 16    | Family             | 10751 |
     | Comedy       | 35    | Animation          | 16    |
     | Crime        | 80    | Horror             | 27    |
     | Documentary  | 99    | Kids               | 10762 |
     | Drama        | 18    | Mystery            | 9648  |
     | Family       | 10751 | Sci-Fi & Fantasy   | 10765 |
     | Fantasy      | 14    | Sci-Fi             | 878   |
     | History      | 36    |                    |       |

   - MovieView – shows details about a specific [movie](https://developer.themoviedb.org/reference/movie-details) or [tv](https://developer.themoviedb.org/reference/tv-series-details) show
   - CreditsView – shows details about the cast in a [movie](https://developer.themoviedb.org/reference/movie-credits) or [tv](https://developer.themoviedb.org/reference/tv-series-details) show
   - TrailersView – shows trailers for a [movie](https://developer.themoviedb.org/reference/movie-videos) or [tv](https://developer.themoviedb.org/reference/tv-series-videos) show
   - ReviewsView – shows review for a [movie](https://developer.themoviedb.org/reference/movie-reviews) or [tv](https://developer.themoviedb.org/reference/tv-series-reviews) show
   - TelevisionView – shows tv shows by TMDB’s 4 tv list categories (e.g. [airing today](https://developer.themoviedb.org/reference/tv-series-airing-today-list))
   - SeasonsView – shows all the seasons for a [tv](https://developer.themoviedb.org/reference/tv-season-details) show
   - EpisodeView – shows all the episodes for a [tv](https://developer.themoviedb.org/reference/tv-season-details) show
   - PersonView – shows details about an [actor](https://developer.themoviedb.org/reference/person-details)
   - CareerView – shows all the [roles](https://developer.themoviedb.org/reference/person-movie-credits) attributed to an actor
   - ImagesView – shows [images](https://developer.themoviedb.org/reference/person-images) attributed to an actor
   - HomeView – the main landing page for the site
   - SearchView – displays search results from the search bar in the Header component
   - ErrorView – shows an error message for pages not found
6. Ensure that router paths use nested and/or dynamic paths whenever possible
7. Ensure that URL paths are respected

## 💡 Tips

- Implement the application in phases
- Commit and push regularly to GitHub
- Leverage TypeScript to reduce bugs with strong typing
- Reuse components whenever possible
- Test frequently
- Fix all linting, TypeScript and formatting warnings early
- Run formatting when needed:

  ```bash
  npm run format
  ```

## 📝 Grading Criteria

- Grades will be based on completeness, efficiency and style
- Code should be well-organized, readable and properly structured
- Proper use of components is expected
- Application should meet all required functionality
- UI should be functional and reasonably consistent with the demo
- This assignment is worth **13%**
- **Plagiarism of any kind will be met with severe consequences**

## ⚠️ Important

- This starter code **must** but used

## 🚨 Caution

- Compliance with the TDSB’s Online Code of Conduct is expected
- Any violation(s) will result in immediate referral to school administration
