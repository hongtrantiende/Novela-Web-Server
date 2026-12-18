# Novela Web Server UI

Static web UI for the Novela MD3 web service, deployed automatically to GitHub Pages.

## Deploy

Push to `main`. GitHub Actions deploys the site with GitHub Pages (`build_type: workflow`).

URL: https://hongtrantiende.github.io/Novela-Web-Server/

## Connect to the phone web service

1. On the phone, enable the Web service (port 1122) in Novela MD3.
2. Open the hosted web UI.
3. Click "Kết nối" / "Connection", enter `http://<phone-lan-ip>:1122/`, and confirm.

You can also pre-fill the server address with a query parameter:

```
https://hongtrantiende.github.io/Novela-Web-Server/?server=http://192.168.1.10:1122/
```

Note: GitHub Pages is HTTPS. Browsers block HTTPS pages from calling `http://` LAN
addresses (mixed content). If the connection fails, open the site settings in the
browser and allow "Insecure content" for the site, or use a local HTTP deployment of
this same site.
