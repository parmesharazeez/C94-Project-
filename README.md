# C94-Project-

Enter a sample name to write a practice record under that key.

## Firebase setup

Before running, replace the sample web configuration in `practice.js` with your own Firebase Realtime Database settings, including `databaseURL`. Use an isolated test project and review its access rules. This demo uses display names without authentication. Use fictional data only. The Firebase SDK loads from Google’s CDN.

## Run locally

From the project directory, serve the files with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the demo](http://127.0.0.1:8000/practice.html) in a current browser. No build step is required.
