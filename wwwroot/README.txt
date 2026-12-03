Siddhi Hospital favicon files

Copy all favicon files into the website's wwwroot folder (same folder as index.html).

Add these lines inside the <head> section of index.html:

<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="favicon-16.png">
<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">

The 192px and 512px PNG files are also included for Android/PWA use if needed.
